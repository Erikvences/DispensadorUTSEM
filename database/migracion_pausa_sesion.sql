USE dispensador_utsem;

ALTER TABLE sesionqr
    MODIFY COLUMN estado VARCHAR(20) NOT NULL;
