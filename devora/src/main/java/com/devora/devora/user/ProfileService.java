package com.devora.devora.user;

import java.util.List;
import java.util.UUID;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService {
    private final JdbcClient db;

    public ProfileService(JdbcClient db) {
        this.db = db;
    }

    public ProfileResponse get(UUID userId) {
        List<String> skills = db.sql("""
                SELECT s.name FROM skills s
                JOIN user_skills us ON us.skill_id = s.id
                WHERE us.user_id = ? ORDER BY s.name""")
                .param(userId).query(String.class).list();

        return db.sql("""
                SELECT u.name, p.bio, p.hours_per_week,
                       ARRAY(SELECT jsonb_array_elements_text(COALESCE(p.links, '[]'::jsonb))) AS links
                FROM users u LEFT JOIN profiles p ON p.user_id = u.id
                WHERE u.id = ?""")
                .param(userId)
                .query((rs, row) -> new ProfileResponse(
                        rs.getString("name"),
                        rs.getString("bio"),
                        rs.getObject("hours_per_week", Integer.class),
                        List.of((String[]) rs.getArray("links").getArray()),
                        skills))
                .single();
    }

    @Transactional
    public ProfileResponse save(UUID userId, ProfileRequest request) {
        db.sql("""
                INSERT INTO profiles (user_id, bio, hours_per_week, links)
                VALUES (?, ?, ?, to_jsonb(CAST(? AS text[])))
                ON CONFLICT (user_id) DO UPDATE
                SET bio = EXCLUDED.bio,
                    hours_per_week = EXCLUDED.hours_per_week,
                    links = EXCLUDED.links""")
                .params(userId, request.bio(), request.hoursPerWeek(),
                        request.links().toArray(String[]::new))
                .update();

        db.sql("DELETE FROM user_skills WHERE user_id = ?").param(userId).update();

        for (String skill : request.skills()) {
            String name = skill.trim();
            db.sql("INSERT INTO skills (name) VALUES (?) ON CONFLICT (lower(name)) DO NOTHING")
                    .param(name).update();
            db.sql("""
                    INSERT INTO user_skills (user_id, skill_id)
                    SELECT ?, id FROM skills WHERE lower(name) = lower(?)
                    ON CONFLICT DO NOTHING""")
                    .params(userId, name).update();
        }
        return get(userId);
    }
}