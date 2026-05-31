package com.example.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ContentController {

    @GetMapping("/api/public")
    public String publicContent() {
        return "Public Content";
    }

    @GetMapping("/api/user")
    public String userContent() {
        return "User Content";
    }

    @GetMapping("/api/admin")
    public String adminContent() {
        return "Admin Content";
    }
}
