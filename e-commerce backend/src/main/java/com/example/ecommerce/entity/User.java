package com.example.ecommerce.entity;

import javax.persistence.*;
import java.util.Set;

@Entity
@Table(name = "users")  // ✅ Explicit table name
public class User {

    @Id
    @Column(name = "user_name") // ✅ Explicit column name
    private String userName;

    @Column(name = "first_name") // ✅ Matches DB column
    private String userFirstName;

    @Column(name = "last_name")
    private String userLastName;

    @Column(name = "password")
    private String userPassword;

    @ManyToMany(fetch = FetchType.EAGER, cascade = CascadeType.ALL)
    @JoinTable(
            name = "user_role", // ✅ Table name
            joinColumns = @JoinColumn(name = "user_id"), // ✅ FK in join table
            inverseJoinColumns = @JoinColumn(name = "role_id") // ✅ FK in join table
    )
    private Set<Role> role;

    // Getters and Setters
    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserFirstName() {
        return userFirstName;
    }

    public void setUserFirstName(String userFirstName) {
        this.userFirstName = userFirstName;
    }

    public String getUserLastName() {
        return userLastName;
    }

    public void setUserLastName(String userLastName) {
        this.userLastName = userLastName;
    }

    public String getUserPassword() {
        return userPassword;
    }

    public void setUserPassword(String userPassword) {
        this.userPassword = userPassword;
    }

    public Set<Role> getRole() {
        return role;
    }

    public void setRole(Set<Role> role) {
        this.role = role;
    }
}
