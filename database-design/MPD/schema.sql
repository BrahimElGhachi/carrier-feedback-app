-- ==========================================
-- CARRIER FEEDBACK APP
-- Modèle Physique de Données (MPD)
-- Base de données : PostgreSQL
-- ==========================================


-- 1. TABLE CARRIER
-- Contient les compagnies maritimes

CREATE TABLE carrier (

    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(100) NOT NULL

);


-- 2. TABLE AUTHOR
-- Contient les collaborateurs qui rédigent les feedbacks

CREATE TABLE author (

    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    full_name VARCHAR(150) NOT NULL

);


-- 3. TABLE FEEDBACK
-- Contient les feedbacks associés aux carriers et aux auteurs

CREATE TABLE feedback (

    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    category VARCHAR(50) NOT NULL,

    mbr_period VARCHAR(7) NOT NULL,

    description TEXT NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    carrier_id INTEGER NOT NULL,

    author_id INTEGER NOT NULL,

    CONSTRAINT fk_feedback_carrier
        FOREIGN KEY (carrier_id)
        REFERENCES carrier(id),

    CONSTRAINT fk_feedback_author
        FOREIGN KEY (author_id)
        REFERENCES author(id)

);