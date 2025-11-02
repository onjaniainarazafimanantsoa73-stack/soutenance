-- Script de création de la base de données MySQL pour ASMIL Toliara
-- Base de données: asmil_toliara

CREATE DATABASE IF NOT EXISTS asmil_toliara CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE asmil_toliara;

-- Table personnel (admin et secrétaire)
CREATE TABLE IF NOT EXISTS personnel (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom_complet VARCHAR(255) NOT NULL,
  adresse TEXT NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  numero_telephone VARCHAR(20) NOT NULL,
  mot_de_passe VARCHAR(255) NOT NULL,
  role ENUM('admin', 'secretary') NOT NULL DEFAULT 'secretary',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT NULL,
  FOREIGN KEY (created_by) REFERENCES personnel(id) ON DELETE SET NULL,
  INDEX idx_email (email),
  INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertion de l'administrateur par défaut
INSERT INTO personnel (nom_complet, adresse, email, numero_telephone, mot_de_passe, role) 
VALUES ('Administrateur Principal', 'Toliara, Madagascar', 'admin@asmil-toliara.mg', '+261 34 00 000 00', 'admin123', 'admin');

-- Vue pour afficher les utilisateurs sans mot de passe
CREATE OR REPLACE VIEW personnel_view AS
SELECT 
  id,
  nom_complet,
  adresse,
  email,
  numero_telephone,
  role,
  created_at,
  created_by
FROM personnel;
