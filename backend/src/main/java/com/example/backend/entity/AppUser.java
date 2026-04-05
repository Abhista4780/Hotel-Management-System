package com.example.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String role; // "user" or "admin"

    public AppUser() {}

    public AppUser(String email, String password, String fullName, String role) {
        this.email    = email;
        this.password = password;
        this.fullName = fullName;
        this.role     = role;
    }

    public Long getId()             { return id; }
    public String getEmail()        { return email; }
    public String getPassword()     { return password; }
    public String getFullName()     { return fullName; }
    public String getRole()         { return role; }

    public void setEmail(String email)        { this.email = email; }
    public void setPassword(String password)  { this.password = password; }
    public void setFullName(String fullName)  { this.fullName = fullName; }
    public void setRole(String role)          { this.role = role; }
}
