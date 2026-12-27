package com.devora.devora.user;

import jakarta.validation.constraints.*;
import java.util.List;

public record ProfileRequest(
        @Size(max = 500) String bio,
        @Min(0) @Max(168) Integer hoursPerWeek,
        @NotNull @Size(max = 5) List<@NotBlank @Size(max = 200) @Pattern(regexp = "https?://.+") String> links,
        @NotNull @Size(max = 15) List<@NotBlank @Size(max = 50) String> skills) {}