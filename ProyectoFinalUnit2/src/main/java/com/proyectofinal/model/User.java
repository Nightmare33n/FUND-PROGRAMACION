package com.proyectofinal.model;

/**
 * Modelo de Usuario
 * Representa un usuario del sistema con credenciales
 */
public class User {
    private String username;
    private String password;

    public User(String username, String password) {
        this.username = username;
        this.password = password;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    /**
     * Valida las credenciales del usuario
     * @param inputUsername usuario ingresado
     * @param inputPassword contraseña ingresada
     * @return true si las credenciales coinciden
     */
    public boolean validateCredentials(String inputUsername, String inputPassword) {
        return this.username.equals(inputUsername) && this.password.equals(inputPassword);
    }

    @Override
    public String toString() {
        return "User{" +
                "username='" + username + '\'' +
                '}';
    }
}
