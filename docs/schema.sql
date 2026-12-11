CREATE TABLE tipo_identificacion (
    id SERIAL PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(80) NOT NULL
);

CREATE TABLE cliente (
    id SERIAL PRIMARY KEY,
    tipo_identificacion_id INTEGER NOT NULL REFERENCES tipo_identificacion(id),
    identificacion VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    email VARCHAR(120),
    telefono VARCHAR(30),
    direccion VARCHAR(250),
    activo BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE impuesto (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(60) NOT NULL UNIQUE,
    porcentaje NUMERIC(5,2) NOT NULL CHECK (porcentaje >= 0 AND porcentaje <= 100)
);

CREATE TABLE producto (
    id SERIAL PRIMARY KEY,
    codigo VARCHAR(30) NOT NULL UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    precio_unitario NUMERIC(18,2) NOT NULL CHECK (precio_unitario >= 0),
    impuesto_id INTEGER NOT NULL REFERENCES impuesto(id),
    activo BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE forma_pago (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE factura (
    id SERIAL PRIMARY KEY,
    numero VARCHAR(20) NOT NULL UNIQUE,
    fecha_emision DATE NOT NULL DEFAULT CURRENT_DATE,
    fecha_vencimiento DATE,
    cliente_id INTEGER NOT NULL REFERENCES cliente(id),
    forma_pago_id INTEGER NOT NULL REFERENCES forma_pago(id),
    estado VARCHAR(15) NOT NULL DEFAULT 'BORRADOR' CHECK (estado IN ('BORRADOR', 'EMITIDA', 'PAGADA', 'ANULADA')),
    subtotal NUMERIC(18,2) NOT NULL DEFAULT 0,
    descuento NUMERIC(18,2) NOT NULL DEFAULT 0,
    impuestos NUMERIC(18,2) NOT NULL DEFAULT 0,
    total NUMERIC(18,2) NOT NULL DEFAULT 0,
    observaciones TEXT,
    CHECK (fecha_vencimiento IS NULL OR fecha_vencimiento >= fecha_emision)
);

CREATE TABLE factura_detalle (
    id SERIAL PRIMARY KEY,
    factura_id INTEGER NOT NULL REFERENCES factura(id) ON DELETE CASCADE,
    producto_id INTEGER NOT NULL REFERENCES producto(id),
    descripcion VARCHAR(250) NOT NULL,
    cantidad NUMERIC(12,2) NOT NULL CHECK (cantidad > 0),
    precio_unitario NUMERIC(18,2) NOT NULL CHECK (precio_unitario >= 0),
    descuento NUMERIC(18,2) NOT NULL DEFAULT 0 CHECK (descuento >= 0),
    impuesto_id INTEGER NOT NULL REFERENCES impuesto(id),
    porcentaje_impuesto NUMERIC(5,2) NOT NULL DEFAULT 0,
    subtotal NUMERIC(18,2) NOT NULL DEFAULT 0,
    valor_impuesto NUMERIC(18,2) NOT NULL DEFAULT 0,
    total NUMERIC(18,2) NOT NULL DEFAULT 0
);

CREATE INDEX ix_factura_cliente ON factura (cliente_id);
CREATE INDEX ix_factura_fecha ON factura (fecha_emision);
CREATE INDEX ix_factura_detalle_factura ON factura_detalle (factura_id);
