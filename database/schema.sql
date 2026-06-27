-- ============================================================
-- IoT Master — Database Schema
-- Run this ONCE to create the database and all tables.
-- MySQL 8.0+
-- ============================================================

CREATE DATABASE IF NOT EXISTS iot_master
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE iot_master;

-- ── Users ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id            BIGINT       AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL UNIQUE,
    password      VARCHAR(255) NOT NULL,
    role          ENUM('USER','ADMIN') NOT NULL DEFAULT 'USER',
    created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP,
    profile_image VARCHAR(500)
);

-- ── IoT Components ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS iot_components (
    id                  BIGINT       AUTO_INCREMENT PRIMARY KEY,
    name                VARCHAR(255) NOT NULL,
    category            VARCHAR(100) NOT NULL,
    description         TEXT,
    image_url           VARCHAR(500),
    youtube_url         VARCHAR(500),
    purchase_url        VARCHAR(500),
    specifications      TEXT,
    working_principle   TEXT,
    applications        TEXT,
    difficulty_level    VARCHAR(50),
    wiring_info         TEXT,
    usage_instructions  TEXT,
    operating_voltage   VARCHAR(100),
    interface_type      VARCHAR(100)
);

-- ── Projects ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS projects (
    id                   BIGINT       AUTO_INCREMENT PRIMARY KEY,
    name                 VARCHAR(255) NOT NULL,
    description          TEXT,
    difficulty           VARCHAR(50),
    estimated_cost       VARCHAR(100),
    estimated_time       VARCHAR(100),
    image_url            VARCHAR(500),
    category             VARCHAR(100),
    objective            TEXT,
    components_required  TEXT,
    circuit_diagram_url  VARCHAR(500),
    source_code          LONGTEXT,
    youtube_url          VARCHAR(500),
    expected_output      TEXT,
    step_by_step         LONGTEXT
);

-- ── Saved Components ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS saved_components (
    id           BIGINT   AUTO_INCREMENT PRIMARY KEY,
    user_id      BIGINT   NOT NULL,
    component_id BIGINT   NOT NULL,
    saved_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)      REFERENCES users(id)          ON DELETE CASCADE,
    FOREIGN KEY (component_id) REFERENCES iot_components(id) ON DELETE CASCADE,
    UNIQUE KEY uq_user_component (user_id, component_id)
);
