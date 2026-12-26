CREATE TABLE users (
                       id            UUID PRIMARY KEY,
                       name          VARCHAR(100) NOT NULL,
                       email         VARCHAR(254) NOT NULL,
                       password_hash VARCHAR(100) NOT NULL,
                       status        VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
                       role          VARCHAR(20)  NOT NULL DEFAULT 'MEMBER',
                       created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
                       updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
                       version       BIGINT       NOT NULL DEFAULT 0
);

CREATE UNIQUE INDEX ux_users_email ON users (lower(email));