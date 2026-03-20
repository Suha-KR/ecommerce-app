package com.example.ecommerce.service;

import com.example.ecommerce.dao.RoleDao;
import com.example.ecommerce.dao.UserDao;
import com.example.ecommerce.entity.Role;
import com.example.ecommerce.entity.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Set;

@Service
public class UserService {

    @Autowired
    private UserDao userDao;

    @Autowired
    private RoleDao roleDao;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // 🔑 Initialize default roles and users
    public void initRolesAndUser() {

        // Admin Role
        Role adminRole = roleDao.findByRoleName("Admin");
        if (adminRole == null) {
            adminRole = new Role();
            adminRole.setRoleName("Admin");
            adminRole.setRoleDescription("Admin role");
            roleDao.save(adminRole);
        }

        // User Role
        Role userRole = roleDao.findByRoleName("User");
        if (userRole == null) {
            userRole = new Role();
            userRole.setRoleName("User");
            userRole.setRoleDescription("Default role");
            roleDao.save(userRole);
        }

        // Admin User
        if (!userDao.existsById("admin123")) {
            User adminUser = new User();
            adminUser.setUserName("admin123");
            adminUser.setUserPassword(getEncodedPassword("admin@pass"));
            adminUser.setUserFirstName("admin");
            adminUser.setUserLastName("admin");
            Set<Role> adminRoles = new HashSet<>();
            adminRoles.add(adminRole);
            adminUser.setRole(adminRoles);
            userDao.save(adminUser);
        }

        // Normal User
        if (!userDao.existsById("raj123")) {
            User user = new User();
            user.setUserName("raj123");
            user.setUserPassword(getEncodedPassword("raj@123"));
            user.setUserFirstName("raj");
            user.setUserLastName("sharma");
            Set<Role> userRoles = new HashSet<>();
            userRoles.add(userRole);
            user.setRole(userRoles);
            userDao.save(user);
        }
    }

    // 🔑 Register a new user
    public User registerNewUser(User user) {
        Role role = roleDao.findByRoleName("User");
        if (role == null) {
            throw new RuntimeException("Default role 'User' not found");
        }

        Set<Role> userRoles = new HashSet<>();
        userRoles.add(role);
        user.setRole(userRoles);
        user.setUserPassword(getEncodedPassword(user.getUserPassword()));

        return userDao.save(user);
    }

    // 🔑 Encode password
    public String getEncodedPassword(String password) {
        return passwordEncoder.encode(password);
    }
}
