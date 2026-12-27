CREATE TABLE profiles (
                          user_id        UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
                          bio            VARCHAR(500),
                          links          JSONB NOT NULL DEFAULT '[]',
                          hours_per_week SMALLINT CHECK (hours_per_week BETWEEN 0 AND 168)
);

CREATE TABLE skills (
                        id   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                        name VARCHAR(50) NOT NULL
);

CREATE UNIQUE INDEX ux_skills_name ON skills (lower(name));

CREATE TABLE user_skills (
                             user_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                             skill_id UUID NOT NULL REFERENCES skills(id),
                             PRIMARY KEY (user_id, skill_id)
);