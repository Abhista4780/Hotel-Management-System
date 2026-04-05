package com.example.backend.controller;

import com.example.backend.config.JwtUtil;
import com.example.backend.entity.AppUser;
import com.example.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository  userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil         jwtUtil;

    public AuthController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder,
                          JwtUtil jwtUtil) {
        this.userRepository  = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil         = jwtUtil;
    }

    // ── REGISTER ──────────────────────────────────────────────
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String email    = body.getOrDefault("email",    "").trim().toLowerCase();
        String password = body.getOrDefault("password", "").trim();
        String fullName = body.getOrDefault("fullName", "").trim();

        if (email.isEmpty() || password.isEmpty() || fullName.isEmpty())
            return ResponseEntity.badRequest().body(Map.of("message", "All fields are required."));

        if (password.length() < 6)
            return ResponseEntity.badRequest().body(Map.of("message", "Password must be at least 6 characters."));

        if (userRepository.existsByEmail(email))
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("message", "An account with this email already exists."));

        AppUser user = new AppUser(email, passwordEncoder.encode(password), fullName, "user");
        userRepository.save(user);

        String token = jwtUtil.generateToken(email, "user");
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "token",    token,
                "email",    email,
                "fullName", fullName,
                "role",     "user"
        ));
    }

    // ── LOGIN ─────────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email    = body.getOrDefault("email",    "").trim().toLowerCase();
        String password = body.getOrDefault("password", "").trim();

        if (email.isEmpty() || password.isEmpty())
            return ResponseEntity.badRequest().body(Map.of("message", "Email and password are required."));

        Optional<AppUser> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty())
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "No account found with this email."));

        AppUser user = userOpt.get();
        if (!passwordEncoder.matches(password, user.getPassword()))
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Incorrect password."));

        String token = jwtUtil.generateToken(email, user.getRole());
        return ResponseEntity.ok(Map.of(
                "token",    token,
                "email",    email,
                "fullName", user.getFullName(),
                "role",     user.getRole()
        ));
    }
}
