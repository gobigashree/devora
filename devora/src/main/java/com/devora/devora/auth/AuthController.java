package com.devora.devora.auth;

import com.devora.devora.user.User;
import jakarta.validation.Valid;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthService authService;
    private final TokenService tokenService;

    public AuthController(AuthService authService, TokenService tokenService) {
        this.authService = authService;
        this.tokenService = tokenService;
    }

    record RegisterResponse(UUID id, String name, String email) {}

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    RegisterResponse register(@Valid @RequestBody RegisterRequest request) {
        User user = authService.register(request);
        return new RegisterResponse(user.getId(), user.getName(), user.getEmail());
    }

    @PostMapping("/login")
    Map<String, String> login(@Valid @RequestBody LoginRequest request) {
        User user = authService.authenticate(request);
        return Map.of("accessToken", tokenService.create(user));
    }
}