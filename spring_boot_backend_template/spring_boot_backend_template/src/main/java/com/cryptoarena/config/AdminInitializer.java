package com.cryptoarena.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.cryptoarena.entities.User;
import com.cryptoarena.enums.Role;
import com.cryptoarena.enums.UserStatus;
import com.cryptoarena.repositories.UserRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class AdminInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        if (!userRepository.existsByEmail("admin@cryptoarena.com")) {

            User admin = new User();

            admin.setUserName("admin");
            admin.setEmail("admin@cryptoarena.com");
            admin.setPassword(passwordEncoder.encode(System.getenv("ADMIN_PASSWORD")));
            admin.setPhoneNo("9999999999");
            admin.setProfileImage(null);

            admin.setRole(Role.ADMIN);
            admin.setStatus(UserStatus.ACTIVE);

            userRepository.save(admin);

            System.out.println("==================================");
            System.out.println("Default Admin Created Successfully");
            System.out.println("Email : admin@cryptoarena.com");
            System.out.println("Password : Admin@123");
            System.out.println("==================================");
        }
    }
}