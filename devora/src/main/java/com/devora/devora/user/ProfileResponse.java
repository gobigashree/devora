package com.devora.devora.user;

import java.util.List;

public record ProfileResponse(
        String name, String bio, Integer hoursPerWeek,
        List<String> links, List<String> skills) {}