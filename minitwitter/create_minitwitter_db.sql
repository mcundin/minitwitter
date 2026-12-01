-- Script para crear la base de datos minitwitter en MySQL
-- Ejecutar como usuario root o administrador local.

CREATE DATABASE IF NOT EXISTS minitwitter
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

DROP USER IF EXISTS 'admin'@'localhost';
CREATE USER 'admin'@'localhost' IDENTIFIED BY 'admin';
GRANT ALL PRIVILEGES ON minitwitter.* TO 'admin'@'localhost';
FLUSH PRIVILEGES;

USE minitwitter;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS posts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    body TEXT,
    user_id BIGINT NOT NULL,
    CONSTRAINT fk_post_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO users (id, username, name, email) VALUES
    (1, 'alice', 'Alicia Pérez', 'alice@minitwitter.local'),
    (2, 'bob', 'Borja Iglesias', 'bob@minitwitter.local'),
    (3, 'carla', 'Carla Soto', 'carla@minitwitter.local');

INSERT IGNORE INTO posts (id, title, body, user_id) VALUES
    (1, 'Primer post', 'Bienvenido a MiniTwitter. Este es el primer post de demostración.', 1),
    (2, 'Estado del día', 'Hoy he estudiado Spring MVC y he generado un backend REST para MiniTwitter.', 2),
    (3, 'Nuevo diseño', 'La interfaz está construida con HTML estático, CSS y JavaScript. Se comunica con /api/posts.', 3),
    (4, 'Demo en marcha', 'Puedes crear, editar y eliminar posts desde la aplicación web.', 1);

SHOW TABLES;
