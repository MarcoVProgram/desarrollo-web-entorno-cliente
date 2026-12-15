/*DROP DATABASE IF EXISTS usuarios;
DROP USER IF EXISTS 'admin'@'localhost';*/
CREATE DATABASE IF NOT EXISTS usuarios CHARACTER SET utf8mb4;
CREATE USER IF NOT EXISTS 'admin'@'localhost' IDENTIFIED BY '@Daw2';
GRANT ALL PRIVILEGES ON usuarios.* TO 'admin'@'localhost';