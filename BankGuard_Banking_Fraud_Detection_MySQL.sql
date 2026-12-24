-- ============================================================
-- BANKING FRAUD DETECTION SYSTEM
-- MySQL 8.x | MySQL Workbench ready
-- Database objects: 18 tables, views, procedures, triggers,
-- event scheduler, sample data, and advanced analytics queries.
-- ============================================================

DROP DATABASE IF EXISTS banking_fraud_detection;
CREATE DATABASE banking_fraud_detection
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;
USE banking_fraud_detection;

-- ============================================================
-- 1. MASTER / SECURITY TABLES
-- ============================================================

CREATE TABLE branches (
    branch_id INT AUTO_INCREMENT PRIMARY KEY,
    branch_code VARCHAR(10) NOT NULL UNIQUE,
    branch_name VARCHAR(100) NOT NULL,
    city VARCHAR(80) NOT NULL,
    state VARCHAR(80) NOT NULL,
    ifsc_code VARCHAR(20) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE customers (
    customer_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_code VARCHAR(20) NOT NULL UNIQUE,
    full_name VARCHAR(120) NOT NULL,
    date_of_birth DATE NOT NULL,
    mobile VARCHAR(15) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    risk_profile ENUM('LOW','MEDIUM','HIGH') NOT NULL DEFAULT 'LOW',
    kyc_status ENUM('PENDING','VERIFIED','REJECTED') NOT NULL DEFAULT 'PENDING',
    home_city VARCHAR(80) NOT NULL,
    home_state VARCHAR(80) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_customer_risk (risk_profile),
    INDEX idx_customer_kyc (kyc_status)
);

CREATE TABLE employees (
    employee_id INT AUTO_INCREMENT PRIMARY KEY,
    branch_id INT NOT NULL,
    employee_code VARCHAR(20) NOT NULL UNIQUE,
    employee_name VARCHAR(120) NOT NULL,
    role_name ENUM('TELLER','MANAGER','FRAUD_ANALYST','ADMIN') NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    active_flag BOOLEAN NOT NULL DEFAULT TRUE,
    hired_at DATE NOT NULL,
    CONSTRAINT fk_employee_branch
      FOREIGN KEY (branch_id) REFERENCES branches(branch_id)
);

CREATE TABLE user_logins (
    login_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    login_at DATETIME NOT NULL,
    ip_address VARCHAR(45) NOT NULL,
    device_id VARCHAR(100) NOT NULL,
    city VARCHAR(80) NOT NULL,
    country VARCHAR(80) NOT NULL DEFAULT 'India',
    login_status ENUM('SUCCESS','FAILED','BLOCKED') NOT NULL,
    failure_reason VARCHAR(255),
    INDEX idx_login_customer_time (customer_id, login_at),
    INDEX idx_login_ip (ip_address),
    CONSTRAINT fk_login_customer
      FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- ============================================================
-- 2. ACCOUNT / PAYMENT TABLES
-- ============================================================

CREATE TABLE accounts (
    account_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    branch_id INT NOT NULL,
    account_number VARCHAR(20) NOT NULL UNIQUE,
    account_type ENUM('SAVINGS','CURRENT','SALARY') NOT NULL,
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    opening_balance DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    current_balance DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    daily_limit DECIMAL(15,2) NOT NULL DEFAULT 100000.00,
    account_status ENUM('ACTIVE','FROZEN','CLOSED') NOT NULL DEFAULT 'ACTIVE',
    opened_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_activity_at DATETIME,
    UNIQUE KEY uq_customer_account_type (customer_id, account_type),
    INDEX idx_account_customer (customer_id),
    INDEX idx_account_status (account_status),
    CONSTRAINT fk_account_customer
      FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    CONSTRAINT fk_account_branch
      FOREIGN KEY (branch_id) REFERENCES branches(branch_id),
    CONSTRAINT chk_account_balance CHECK (current_balance >= 0)
);

CREATE TABLE beneficiaries (
    beneficiary_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    beneficiary_name VARCHAR(120) NOT NULL,
    beneficiary_account VARCHAR(20) NOT NULL,
    beneficiary_ifsc VARCHAR(20) NOT NULL,
    beneficiary_bank VARCHAR(120) NOT NULL,
    relationship_type ENUM('SELF','FAMILY','FRIEND','MERCHANT','OTHER') DEFAULT 'OTHER',
    added_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status ENUM('ACTIVE','BLOCKED') NOT NULL DEFAULT 'ACTIVE',
    UNIQUE KEY uq_customer_beneficiary (customer_id, beneficiary_account),
    CONSTRAINT fk_beneficiary_customer
      FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

CREATE TABLE merchants (
    merchant_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    merchant_code VARCHAR(30) NOT NULL UNIQUE,
    merchant_name VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    city VARCHAR(80) NOT NULL,
    state VARCHAR(80) NOT NULL,
    risk_level ENUM('LOW','MEDIUM','HIGH') DEFAULT 'LOW',
    status ENUM('ACTIVE','SUSPENDED') DEFAULT 'ACTIVE',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payment_channels (
    channel_id INT AUTO_INCREMENT PRIMARY KEY,
    channel_code VARCHAR(20) NOT NULL UNIQUE,
    channel_name VARCHAR(80) NOT NULL UNIQUE,
    description VARCHAR(255)
);

CREATE TABLE bank_transactions (
    transaction_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    account_id BIGINT NOT NULL,
    beneficiary_id BIGINT NULL,
    merchant_id BIGINT NULL,
    channel_id INT NOT NULL,
    transaction_ref VARCHAR(40) NOT NULL UNIQUE,
    transaction_type ENUM('CREDIT','DEBIT') NOT NULL,
    transaction_amount DECIMAL(15,2) NOT NULL,
    transaction_time DATETIME NOT NULL,
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    source_ip VARCHAR(45),
    source_device_id VARCHAR(100),
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6),
    location_city VARCHAR(80),
    status ENUM('PENDING','SUCCESS','FAILED','REVERSED','BLOCKED') NOT NULL DEFAULT 'SUCCESS',
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_txn_account_time (account_id, transaction_time),
    INDEX idx_txn_type_status (transaction_type, status),
    INDEX idx_txn_amount (transaction_amount),
    INDEX idx_txn_beneficiary (beneficiary_id),
    INDEX idx_txn_merchant (merchant_id),
    CONSTRAINT fk_txn_account
      FOREIGN KEY (account_id) REFERENCES accounts(account_id),
    CONSTRAINT fk_txn_beneficiary
      FOREIGN KEY (beneficiary_id) REFERENCES beneficiaries(beneficiary_id),
    CONSTRAINT fk_txn_merchant
      FOREIGN KEY (merchant_id) REFERENCES merchants(merchant_id),
    CONSTRAINT fk_txn_channel
      FOREIGN KEY (channel_id) REFERENCES payment_channels(channel_id),
    CONSTRAINT chk_txn_amount CHECK (transaction_amount > 0)
);

CREATE TABLE transaction_locations (
    location_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    transaction_id BIGINT NOT NULL,
    city VARCHAR(80) NOT NULL,
    state VARCHAR(80) NOT NULL,
    country VARCHAR(80) NOT NULL DEFAULT 'India',
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6),
    captured_at DATETIME NOT NULL,
    CONSTRAINT fk_location_transaction
      FOREIGN KEY (transaction_id) REFERENCES bank_transactions(transaction_id)
      ON DELETE CASCADE
);

CREATE TABLE cards (
    card_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    account_id BIGINT NOT NULL,
    card_number_masked VARCHAR(25) NOT NULL UNIQUE,
    card_type ENUM('DEBIT','CREDIT') NOT NULL,
    issue_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    status ENUM('ACTIVE','BLOCKED','EXPIRED','HOTLISTED') DEFAULT 'ACTIVE',
    daily_cash_limit DECIMAL(15,2) DEFAULT 50000.00,
    CONSTRAINT fk_card_account
      FOREIGN KEY (account_id) REFERENCES accounts(account_id)
);

CREATE TABLE loans (
    loan_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    loan_type ENUM('HOME','PERSONAL','EDUCATION','VEHICLE','BUSINESS') NOT NULL,
    principal_amount DECIMAL(15,2) NOT NULL,
    outstanding_amount DECIMAL(15,2) NOT NULL,
    interest_rate DECIMAL(5,2) NOT NULL,
    start_date DATE NOT NULL,
    maturity_date DATE NOT NULL,
    status ENUM('ACTIVE','CLOSED','DEFAULTED') DEFAULT 'ACTIVE',
    CONSTRAINT fk_loan_customer
      FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    CONSTRAINT chk_loan_amount CHECK (principal_amount > 0),
    CONSTRAINT chk_loan_outstanding CHECK (outstanding_amount >= 0)
);

-- ============================================================
-- 3. FRAUD MONITORING / RESPONSE TABLES
-- ============================================================

CREATE TABLE fraud_rules (
    rule_id INT AUTO_INCREMENT PRIMARY KEY,
    rule_code VARCHAR(30) NOT NULL UNIQUE,
    rule_name VARCHAR(150) NOT NULL,
    severity ENUM('LOW','MEDIUM','HIGH','CRITICAL') NOT NULL,
    threshold_value DECIMAL(15,2),
    window_minutes INT,
    active_flag BOOLEAN DEFAULT TRUE,
    description VARCHAR(500)
);

CREATE TABLE fraud_alerts (
    alert_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    transaction_id BIGINT NULL,
    customer_id BIGINT NOT NULL,
    rule_id INT NOT NULL,
    alert_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    risk_score INT NOT NULL DEFAULT 0,
    severity ENUM('LOW','MEDIUM','HIGH','CRITICAL') NOT NULL,
    alert_status ENUM('OPEN','INVESTIGATING','CONFIRMED_FRAUD','FALSE_POSITIVE','CLOSED') NOT NULL DEFAULT 'OPEN',
    alert_message VARCHAR(500) NOT NULL,
    assigned_employee_id INT NULL,
    resolved_at DATETIME NULL,
    resolution_notes VARCHAR(500),
    INDEX idx_alert_customer (customer_id),
    INDEX idx_alert_status (alert_status),
    INDEX idx_alert_severity (severity),
    INDEX idx_alert_time (alert_time),
    CONSTRAINT fk_alert_transaction
      FOREIGN KEY (transaction_id) REFERENCES bank_transactions(transaction_id),
    CONSTRAINT fk_alert_customer
      FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    CONSTRAINT fk_alert_rule
      FOREIGN KEY (rule_id) REFERENCES fraud_rules(rule_id),
    CONSTRAINT fk_alert_employee
      FOREIGN KEY (assigned_employee_id) REFERENCES employees(employee_id)
);

CREATE TABLE account_freezes (
    freeze_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    account_id BIGINT NOT NULL,
    alert_id BIGINT NULL,
    frozen_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    frozen_by_employee_id INT NULL,
    reason VARCHAR(500) NOT NULL,
    unfrozen_at DATETIME NULL,
    status ENUM('ACTIVE','RELEASED') DEFAULT 'ACTIVE',
    CONSTRAINT fk_freeze_account
      FOREIGN KEY (account_id) REFERENCES accounts(account_id),
    CONSTRAINT fk_freeze_alert
      FOREIGN KEY (alert_id) REFERENCES fraud_alerts(alert_id),
    CONSTRAINT fk_freeze_employee
      FOREIGN KEY (frozen_by_employee_id) REFERENCES employees(employee_id)
);

CREATE TABLE audit_logs (
    audit_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    entity_name VARCHAR(80) NOT NULL,
    entity_id BIGINT NOT NULL,
    action_type ENUM('INSERT','UPDATE','DELETE','FREEZE','UNFREEZE','LOGIN','FRAUD_ALERT') NOT NULL,
    actor_name VARCHAR(120) NOT NULL,
    action_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    old_value JSON NULL,
    new_value JSON NULL,
    description VARCHAR(500)
);

CREATE TABLE daily_fraud_summary (
    summary_date DATE PRIMARY KEY,
    total_transactions BIGINT NOT NULL DEFAULT 0,
    total_value DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    flagged_transactions BIGINT NOT NULL DEFAULT 0,
    flagged_value DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    confirmed_fraud BIGINT NOT NULL DEFAULT 0,
    high_risk_customers BIGINT NOT NULL DEFAULT 0,
    generated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 4. SAMPLE MASTER DATA
-- ============================================================

INSERT INTO branches (branch_code, branch_name, city, state, ifsc_code) VALUES
('JBP01','Jabalpur Main Branch','Jabalpur','Madhya Pradesh','BFRD0001001'),
('IND01','Indore Central Branch','Indore','Madhya Pradesh','BFRD0001002'),
('BPL01','Bhopal City Branch','Bhopal','Madhya Pradesh','BFRD0001003'),
('DEL01','New Delhi Branch','New Delhi','Delhi','BFRD0001004');

INSERT INTO customers
(customer_code, full_name, date_of_birth, mobile, email, risk_profile, kyc_status, home_city, home_state)
VALUES
('CUST001','Aarav Sharma','2002-03-14','9000000001','aarav@example.com','LOW','VERIFIED','Jabalpur','Madhya Pradesh'),
('CUST002','Diya Verma','2001-08-20','9000000002','diya@example.com','MEDIUM','VERIFIED','Indore','Madhya Pradesh'),
('CUST003','Rohan Patel','1999-11-05','9000000003','rohan@example.com','LOW','VERIFIED','Bhopal','Madhya Pradesh'),
('CUST004','Meera Singh','1998-01-30','9000000004','meera@example.com','HIGH','VERIFIED','New Delhi','Delhi'),
('CUST005','Kabir Jain','1997-06-17','9000000005','kabir@example.com','MEDIUM','VERIFIED','Jabalpur','Madhya Pradesh'),
('CUST006','Ananya Gupta','2000-12-09','9000000006','ananya@example.com','LOW','VERIFIED','Indore','Madhya Pradesh'),
('CUST007','Vivek Rao','1995-10-22','9000000007','vivek@example.com','HIGH','VERIFIED','New Delhi','Delhi'),
('CUST008','Ishita Khan','2003-05-11','9000000008','ishita@example.com','MEDIUM','VERIFIED','Bhopal','Madhya Pradesh');

INSERT INTO employees (branch_id, employee_code, employee_name, role_name, email, hired_at) VALUES
(1,'EMP001','Neha Mishra','MANAGER','neha@bank.local','2022-06-01'),
(2,'EMP002','Arjun Mehta','FRAUD_ANALYST','arjun@bank.local','2023-02-15'),
(3,'EMP003','Pooja Sharma','TELLER','pooja@bank.local','2024-01-10'),
(4,'EMP004','Rahul Desai','FRAUD_ANALYST','rahul@bank.local','2021-08-19');

INSERT INTO accounts
(customer_id, branch_id, account_number, account_type, opening_balance, current_balance, daily_limit, last_activity_at)
VALUES
(1,1,'100000000001','SAVINGS',75000,73500,100000,'2026-09-16 10:30:00'),
(2,2,'100000000002','SAVINGS',125000,94000,100000,'2026-09-16 12:15:00'),
(3,3,'100000000003','SALARY',90000,87000,150000,'2026-09-16 09:40:00'),
(4,4,'100000000004','CURRENT',500000,318000,500000,'2026-09-16 13:00:00'),
(5,1,'100000000005','SAVINGS',210000,198000,200000,'2026-09-16 11:20:00'),
(6,2,'100000000006','SAVINGS',80000,77000,100000,'2026-09-16 08:45:00'),
(7,4,'100000000007','CURRENT',650000,390000,500000,'2026-09-16 14:10:00'),
(8,3,'100000000008','SAVINGS',145000,139000,100000,'2026-09-16 15:00:00');

INSERT INTO beneficiaries
(customer_id, beneficiary_name, beneficiary_account, beneficiary_ifsc, beneficiary_bank, relationship_type)
VALUES
(1,'Raj Sharma','200000000001','BFRD0001001','Bank Fraud Demo','FAMILY'),
(1,'Online Mart','200000000002','BFRD0001002','Bank Fraud Demo','MERCHANT'),
(2,'Sneha Verma','200000000003','BFRD0001002','Bank Fraud Demo','FAMILY'),
(4,'Unknown Beneficiary','200000000004','BFRD0001004','Bank Fraud Demo','OTHER'),
(7,'Crypto Exchange Demo','200000000005','BFRD0001004','Bank Fraud Demo','OTHER');

INSERT INTO merchants
(merchant_code, merchant_name, category, city, state, risk_level)
VALUES
('M001','Campus Store','Education','Jabalpur','Madhya Pradesh','LOW'),
('M002','Travel Hub','Travel','Indore','Madhya Pradesh','MEDIUM'),
('M003','Gaming Zone','Gaming','Bhopal','Madhya Pradesh','MEDIUM'),
('M004','Luxury Electronics','Electronics','New Delhi','Delhi','HIGH'),
('M005','Everyday Grocery','Grocery','Jabalpur','Madhya Pradesh','LOW');

INSERT INTO payment_channels (channel_code, channel_name, description) VALUES
('UPI','UPI','Real-time UPI payments'),
('NETBANK','Net Banking','Internet banking transfer'),
('ATM','ATM','Cash withdrawal / ATM transaction'),
('POS','POS','Point of sale card transaction'),
('IMPS','IMPS','Immediate payment service'),
('NEFT','NEFT','Bank transfer'),
('RTGS','RTGS','High-value bank transfer');

INSERT INTO fraud_rules
(rule_code, rule_name, severity, threshold_value, window_minutes, description)
VALUES
('R001','Large Debit','HIGH',100000,NULL,'Debit above configured large-transaction threshold'),
('R002','Rapid Multiple Debits','HIGH',50000,10,'Multiple large debits from the same account within a short window'),
('R003','Night High-Value Transaction','MEDIUM',50000,NULL,'High-value transaction during 00:00-05:00'),
('R004','Velocity Spike','CRITICAL',150000,30,'Cumulative debit amount exceeds velocity threshold within the time window'),
('R005','Failed Login Burst','HIGH',3,15,'Multiple failed logins for the same customer within a short window'),
('R006','High-Risk Merchant','HIGH',0,NULL,'Transaction at a merchant with HIGH risk classification'),
('R007','Location Anomaly','HIGH',0,60,'Successful logins or transactions appear from unusually distant locations'),
('R008','Daily Limit Breach','CRITICAL',0,NULL,'Debit volume exceeds account daily limit');

INSERT INTO cards
(account_id, card_number_masked, card_type, issue_date, expiry_date, status)
VALUES
(1,'XXXX-XXXX-XXXX-1001','DEBIT','2025-01-10','2030-01-31','ACTIVE'),
(2,'XXXX-XXXX-XXXX-1002','DEBIT','2025-02-20','2030-02-28','ACTIVE'),
(4,'XXXX-XXXX-XXXX-1004','CREDIT','2024-04-15','2029-04-30','ACTIVE'),
(7,'XXXX-XXXX-XXXX-1007','DEBIT','2023-09-01','2028-09-30','ACTIVE');

INSERT INTO loans
(customer_id, loan_type, principal_amount, outstanding_amount, interest_rate, start_date, maturity_date)
VALUES
(1,'EDUCATION',500000,355000,8.25,'2025-07-01','2030-06-30'),
(4,'BUSINESS',2500000,1900000,9.90,'2024-01-15','2031-01-15'),
(7,'PERSONAL',900000,620000,11.50,'2025-03-10','2029-03-10');

-- ============================================================
-- 5. STORED PROCEDURES
-- ============================================================

DELIMITER $$

CREATE PROCEDURE sp_transfer_funds(
    IN p_source_account BIGINT,
    IN p_destination_account BIGINT,
    IN p_amount DECIMAL(15,2),
    IN p_channel_id INT,
    IN p_ip VARCHAR(45),
    IN p_device_id VARCHAR(100),
    IN p_city VARCHAR(80),
    OUT p_reference VARCHAR(40)
)
BEGIN
    DECLARE v_source_balance DECIMAL(15,2);
    DECLARE v_source_status VARCHAR(20);
    DECLARE v_dest_status VARCHAR(20);
    DECLARE v_ref VARCHAR(40);
    DECLARE v_done INT DEFAULT 0;

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    IF p_amount <= 0 THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'Transfer amount must be greater than zero';
    END IF;

    IF p_source_account = p_destination_account THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'Source and destination accounts must be different';
    END IF;

    START TRANSACTION;

    SELECT current_balance, account_status
      INTO v_source_balance, v_source_status
      FROM accounts
      WHERE account_id = p_source_account
      FOR UPDATE;

    SELECT account_status
      INTO v_dest_status
      FROM accounts
      WHERE account_id = p_destination_account
      FOR UPDATE;

    IF v_source_balance IS NULL OR v_dest_status IS NULL THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'One or both accounts do not exist';
    END IF;

    IF v_source_status <> 'ACTIVE' OR v_dest_status <> 'ACTIVE' THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'Both accounts must be ACTIVE';
    END IF;

    IF v_source_balance < p_amount THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'Insufficient balance';
    END IF;

    SET v_ref = CONCAT(
        'TX',
        DATE_FORMAT(NOW(), '%Y%m%d%H%i%s'),
        LPAD(FLOOR(RAND() * 100000), 5, '0')
    );

    UPDATE accounts
       SET current_balance = current_balance - p_amount,
           last_activity_at = NOW()
     WHERE account_id = p_source_account;

    UPDATE accounts
       SET current_balance = current_balance + p_amount,
           last_activity_at = NOW()
     WHERE account_id = p_destination_account;

    INSERT INTO bank_transactions
    (account_id, channel_id, transaction_ref, transaction_type,
     transaction_amount, transaction_time, source_ip, source_device_id,
     location_city, status, description)
    VALUES
    (p_source_account, p_channel_id, v_ref, 'DEBIT',
     p_amount, NOW(), p_ip, p_device_id, p_city, 'SUCCESS',
     CONCAT('Transfer to account ', p_destination_account));

    INSERT INTO bank_transactions
    (account_id, channel_id, transaction_ref, transaction_type,
     transaction_amount, transaction_time, source_ip, source_device_id,
     location_city, status, description)
    VALUES
    (p_destination_account, p_channel_id,
     CONCAT(v_ref,'C'), 'CREDIT',
     p_amount, NOW(), p_ip, p_device_id, p_city, 'SUCCESS',
     CONCAT('Transfer from account ', p_source_account));

    COMMIT;
    SET p_reference = v_ref;
END$$


CREATE PROCEDURE sp_freeze_account(
    IN p_account_id BIGINT,
    IN p_alert_id BIGINT,
    IN p_employee_id INT,
    IN p_reason VARCHAR(500)
)
BEGIN
    START TRANSACTION;

    UPDATE accounts
       SET account_status = 'FROZEN'
     WHERE account_id = p_account_id
       AND account_status <> 'CLOSED';

    INSERT INTO account_freezes
    (account_id, alert_id, frozen_by_employee_id, reason)
    VALUES
    (p_account_id, p_alert_id, p_employee_id, p_reason);

    INSERT INTO audit_logs
    (entity_name, entity_id, action_type, actor_name, description)
    SELECT 'accounts', p_account_id, 'FREEZE',
           COALESCE(e.employee_name,'SYSTEM'),
           p_reason
    FROM employees e
    RIGHT JOIN (SELECT p_employee_id AS employee_id) x
      ON e.employee_id = x.employee_id;

    COMMIT;
END$$


CREATE PROCEDURE sp_customer_risk_score(IN p_customer_id BIGINT, OUT p_score INT)
BEGIN
    DECLARE v_alert_points INT DEFAULT 0;
    DECLARE v_failed_logins INT DEFAULT 0;
    DECLARE v_large_txn INT DEFAULT 0;
    DECLARE v_score INT DEFAULT 0;

    SELECT COALESCE(SUM(
        CASE severity
            WHEN 'CRITICAL' THEN 40
            WHEN 'HIGH' THEN 25
            WHEN 'MEDIUM' THEN 15
            ELSE 5
        END
    ),0)
    INTO v_alert_points
    FROM fraud_alerts
    WHERE customer_id = p_customer_id
      AND alert_time >= NOW() - INTERVAL 30 DAY
      AND alert_status NOT IN ('FALSE_POSITIVE','CLOSED');

    SELECT COUNT(*)
    INTO v_failed_logins
    FROM user_logins
    WHERE customer_id = p_customer_id
      AND login_status = 'FAILED'
      AND login_at >= NOW() - INTERVAL 30 DAY;

    SELECT COUNT(*)
    INTO v_large_txn
    FROM bank_transactions bt
    JOIN accounts a ON a.account_id = bt.account_id
    WHERE a.customer_id = p_customer_id
      AND bt.transaction_type = 'DEBIT'
      AND bt.status = 'SUCCESS'
      AND bt.transaction_amount >= 100000
      AND bt.transaction_time >= NOW() - INTERVAL 30 DAY;

    SET v_score = LEAST(
        100,
        v_alert_points
        + LEAST(v_failed_logins * 5, 20)
        + LEAST(v_large_txn * 10, 30)
    );

    SET p_score = v_score;
END$$


CREATE PROCEDURE sp_daily_fraud_report(IN p_report_date DATE)
BEGIN
    SELECT
        p_report_date AS report_date,
        COUNT(*) AS total_transactions,
        SUM(bt.transaction_amount) AS total_value,
        SUM(bt.status = 'BLOCKED' OR fa.alert_id IS NOT NULL) AS flagged_transactions,
        SUM(CASE WHEN fa.alert_id IS NOT NULL THEN bt.transaction_amount ELSE 0 END) AS flagged_value,
        COUNT(DISTINCT CASE WHEN fa.severity IN ('HIGH','CRITICAL')
                            THEN bt.account_id END) AS high_risk_accounts
    FROM bank_transactions bt
    LEFT JOIN fraud_alerts fa
      ON fa.transaction_id = bt.transaction_id
    WHERE DATE(bt.transaction_time) = p_report_date;
END$$

DELIMITER ;

-- ============================================================
-- 6. TRIGGERS
-- ============================================================

DELIMITER $$

-- Maintain timestamp / validation before transaction insert.
CREATE TRIGGER trg_before_transaction_insert
BEFORE INSERT ON bank_transactions
FOR EACH ROW
BEGIN
    DECLARE v_status VARCHAR(20);
    DECLARE v_customer_id BIGINT;
    DECLARE v_daily_limit DECIMAL(15,2);
    DECLARE v_today_debit DECIMAL(15,2);

    SELECT account_status, customer_id, daily_limit
      INTO v_status, v_customer_id, v_daily_limit
      FROM accounts
      WHERE account_id = NEW.account_id;

    IF v_status IS NULL THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'Account not found';
    END IF;

    IF v_status <> 'ACTIVE' AND NEW.transaction_type = 'DEBIT' THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'Debit is not allowed on non-active account';
    END IF;

    IF NEW.transaction_amount <= 0 THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'Transaction amount must be positive';
    END IF;

    IF NEW.currency <> 'INR' THEN
        SIGNAL SQLSTATE '45000'
          SET MESSAGE_TEXT = 'Demo system accepts INR only';
    END IF;

    SELECT COALESCE(SUM(transaction_amount),0)
      INTO v_today_debit
      FROM bank_transactions
      WHERE account_id = NEW.account_id
        AND transaction_type = 'DEBIT'
        AND status = 'SUCCESS'
        AND DATE(transaction_time) = DATE(NEW.transaction_time);

    IF NEW.transaction_type = 'DEBIT'
       AND v_today_debit + NEW.transaction_amount > v_daily_limit THEN
        SET NEW.status = 'BLOCKED';
    END IF;
END$$


-- Update account balance after successful transaction.
CREATE TRIGGER trg_after_transaction_insert
AFTER INSERT ON bank_transactions
FOR EACH ROW
BEGIN
    IF NEW.status = 'SUCCESS' THEN
        IF NEW.transaction_type = 'DEBIT' THEN
            UPDATE accounts
               SET current_balance = current_balance - NEW.transaction_amount,
                   last_activity_at = NEW.transaction_time
             WHERE account_id = NEW.account_id;
        ELSEIF NEW.transaction_type = 'CREDIT' THEN
            UPDATE accounts
               SET current_balance = current_balance + NEW.transaction_amount,
                   last_activity_at = NEW.transaction_time
             WHERE account_id = NEW.account_id;
        END IF;
    END IF;
END$$


-- Automatic fraud checks after a transaction is inserted.
CREATE TRIGGER trg_fraud_detection_after_transaction
AFTER INSERT ON bank_transactions
FOR EACH ROW
BEGIN
    DECLARE v_customer_id BIGINT;
    DECLARE v_large_threshold DECIMAL(15,2);
    DECLARE v_velocity_threshold DECIMAL(15,2);
    DECLARE v_high_merchant BOOLEAN DEFAULT FALSE;
    DECLARE v_recent_debits INT DEFAULT 0;
    DECLARE v_velocity_amount DECIMAL(15,2) DEFAULT 0;
    DECLARE v_daily_amount DECIMAL(15,2) DEFAULT 0;
    DECLARE v_rule_id INT;

    SELECT customer_id INTO v_customer_id
    FROM accounts
    WHERE account_id = NEW.account_id;

    -- R001 Large debit
    SELECT rule_id, threshold_value INTO v_rule_id, v_large_threshold
    FROM fraud_rules
    WHERE rule_code='R001' AND active_flag=TRUE
    LIMIT 1;

    IF NEW.transaction_type='DEBIT'
       AND NEW.status='SUCCESS'
       AND v_large_threshold IS NOT NULL
       AND NEW.transaction_amount >= v_large_threshold THEN

        INSERT INTO fraud_alerts
        (transaction_id, customer_id, rule_id, risk_score, severity, alert_message)
        VALUES
        (NEW.transaction_id, v_customer_id, v_rule_id, 70, 'HIGH',
         CONCAT('Large debit detected: INR ', FORMAT(NEW.transaction_amount,2)));
    END IF;

    -- R002 Rapid multiple debits
    SELECT rule_id INTO v_rule_id
    FROM fraud_rules
    WHERE rule_code='R002' AND active_flag=TRUE
    LIMIT 1;

    SELECT COUNT(*), COALESCE(SUM(transaction_amount),0)
      INTO v_recent_debits, v_velocity_amount
      FROM bank_transactions
      WHERE account_id=NEW.account_id
        AND transaction_type='DEBIT'
        AND status='SUCCESS'
        AND transaction_time BETWEEN NEW.transaction_time - INTERVAL 10 MINUTE
                                AND NEW.transaction_time;

    IF NEW.transaction_type='DEBIT'
       AND NEW.status='SUCCESS'
       AND v_recent_debits >= 3
       AND v_velocity_amount >= 50000 THEN

        INSERT INTO fraud_alerts
        (transaction_id, customer_id, rule_id, risk_score, severity, alert_message)
        VALUES
        (NEW.transaction_id, v_customer_id, v_rule_id, 80, 'HIGH',
         CONCAT('Rapid debit pattern: ', v_recent_debits,
                ' successful debits totaling INR ', FORMAT(v_velocity_amount,2)));
    END IF;

    -- R003 Night high-value transaction
    SELECT rule_id INTO v_rule_id
    FROM fraud_rules
    WHERE rule_code='R003' AND active_flag=TRUE
    LIMIT 1;

    IF NEW.transaction_type='DEBIT'
       AND NEW.status='SUCCESS'
       AND TIME(NEW.transaction_time) >= '00:00:00'
       AND TIME(NEW.transaction_time) < '05:00:00'
       AND NEW.transaction_amount >= 50000 THEN

        INSERT INTO fraud_alerts
        (transaction_id, customer_id, rule_id, risk_score, severity, alert_message)
        VALUES
        (NEW.transaction_id, v_customer_id, v_rule_id, 55, 'MEDIUM',
         'High-value transaction occurred during night hours');
    END IF;

    -- R004 Velocity spike
    SELECT rule_id, threshold_value INTO v_rule_id, v_velocity_threshold
    FROM fraud_rules
    WHERE rule_code='R004' AND active_flag=TRUE
    LIMIT 1;

    SELECT COALESCE(SUM(transaction_amount),0)
      INTO v_velocity_amount
      FROM bank_transactions
      WHERE account_id=NEW.account_id
        AND transaction_type='DEBIT'
        AND status='SUCCESS'
        AND transaction_time BETWEEN NEW.transaction_time - INTERVAL 30 MINUTE
                                AND NEW.transaction_time;

    IF NEW.transaction_type='DEBIT'
       AND NEW.status='SUCCESS'
       AND v_velocity_threshold IS NOT NULL
       AND v_velocity_amount >= v_velocity_threshold THEN

        INSERT INTO fraud_alerts
        (transaction_id, customer_id, rule_id, risk_score, severity, alert_message)
        VALUES
        (NEW.transaction_id, v_customer_id, v_rule_id, 95, 'CRITICAL',
         CONCAT('30-minute debit velocity exceeded INR ',
                FORMAT(v_velocity_threshold,2),
                '. Observed INR ', FORMAT(v_velocity_amount,2)));
    END IF;

    -- R006 High-risk merchant
    SELECT rule_id INTO v_rule_id
    FROM fraud_rules
    WHERE rule_code='R006' AND active_flag=TRUE
    LIMIT 1;

    SELECT EXISTS(
        SELECT 1 FROM merchants m
        WHERE m.merchant_id=NEW.merchant_id
          AND m.risk_level='HIGH'
    ) INTO v_high_merchant;

    IF NEW.merchant_id IS NOT NULL
       AND NEW.status='SUCCESS'
       AND v_high_merchant THEN

        INSERT INTO fraud_alerts
        (transaction_id, customer_id, rule_id, risk_score, severity, alert_message)
        VALUES
        (NEW.transaction_id, v_customer_id, v_rule_id, 75, 'HIGH',
         'Transaction involved a HIGH-risk merchant');
    END IF;

    -- R008 Daily limit breach for already successful transactions.
    -- A blocked transaction is retained for audit but does not affect balance.
    SELECT rule_id INTO v_rule_id
    FROM fraud_rules
    WHERE rule_code='R008' AND active_flag=TRUE
    LIMIT 1;

    SELECT COALESCE(SUM(transaction_amount),0)
      INTO v_daily_amount
      FROM bank_transactions
      WHERE account_id=NEW.account_id
        AND transaction_type='DEBIT'
        AND status='SUCCESS'
        AND DATE(transaction_time)=DATE(NEW.transaction_time);

    IF NEW.transaction_type='DEBIT'
       AND v_daily_amount >
           (SELECT daily_limit FROM accounts WHERE account_id=NEW.account_id) THEN

        INSERT INTO fraud_alerts
        (transaction_id, customer_id, rule_id, risk_score, severity, alert_message)
        VALUES
        (NEW.transaction_id, v_customer_id, v_rule_id, 100, 'CRITICAL',
         'Daily debit limit was exceeded');
    END IF;
END$$


CREATE TRIGGER trg_login_audit
AFTER INSERT ON user_logins
FOR EACH ROW
BEGIN
    DECLARE v_customer_name VARCHAR(120);

    SELECT full_name INTO v_customer_name
    FROM customers
    WHERE customer_id = NEW.customer_id;

    INSERT INTO audit_logs
    (entity_name, entity_id, action_type, actor_name, description, new_value)
    VALUES
    ('user_logins', NEW.login_id, 'LOGIN', COALESCE(v_customer_name,'SYSTEM'),
     CONCAT('Login status: ', NEW.login_status),
     JSON_OBJECT('ip',NEW.ip_address,'device',NEW.device_id,'city',NEW.city));
END$$

DELIMITER ;

-- ============================================================
-- 7. SAMPLE TRANSACTIONS
-- Note: inserting transactions fires the account-balance and
-- fraud-alert triggers automatically.
-- ============================================================

INSERT INTO bank_transactions
(account_id, beneficiary_id, merchant_id, channel_id, transaction_ref,
 transaction_type, transaction_amount, transaction_time,
 source_ip, source_device_id, location_city, status, description)
VALUES
(1,1,NULL,1,'TXN000001','DEBIT',1500,'2026-09-16 09:10:00',
 '10.0.0.1','DEV-A1','Jabalpur','SUCCESS','Family UPI payment'),
(1,NULL,1,4,'TXN000002','DEBIT',2500,'2026-09-16 09:25:00',
 '10.0.0.1','DEV-A1','Jabalpur','SUCCESS','Campus store purchase'),
(2,3,NULL,2,'TXN000003','DEBIT',35000,'2026-09-16 10:05:00',
 '10.0.0.2','DEV-B2','Indore','SUCCESS','Net banking transfer'),
(2,3,NULL,2,'TXN000004','DEBIT',28000,'2026-09-16 10:08:00',
 '10.0.0.2','DEV-B2','Indore','SUCCESS','Rapid transfer 1'),
(2,3,NULL,2,'TXN000005','DEBIT',22000,'2026-09-16 10:12:00',
 '10.0.0.2','DEV-B2','Indore','SUCCESS','Rapid transfer 2'),
(4,4,NULL,7,'TXN000006','DEBIT',175000,'2026-09-16 13:15:00',
 '10.0.0.4','DEV-D4','New Delhi','SUCCESS','Large RTGS transfer'),
(4,NULL,4,4,'TXN000007','DEBIT',90000,'2026-09-16 13:35:00',
 '10.0.0.4','DEV-D4','New Delhi','SUCCESS','High-risk merchant purchase'),
(7,5,NULL,6,'TXN000008','DEBIT',160000,'2026-09-16 14:00:00',
 '10.0.0.7','DEV-G7','New Delhi','SUCCESS','Large NEFT transfer'),
(8,NULL,2,1,'TXN000009','DEBIT',55000,'2026-09-16 02:20:00',
 '10.0.0.8','DEV-H8','Bhopal','SUCCESS','Night purchase'),
(5,NULL,5,4,'TXN000010','DEBIT',4200,'2026-09-16 11:20:00',
 '10.0.0.5','DEV-E5','Jabalpur','SUCCESS','Grocery payment'),
(3,NULL,NULL,1,'TXN000011','CREDIT',15000,'2026-09-16 09:40:00',
 '10.0.0.3','DEV-C3','Bhopal','SUCCESS','Salary credit');

-- ============================================================
-- 8. SAMPLE LOGIN DATA
-- ============================================================

INSERT INTO user_logins
(customer_id, login_at, ip_address, device_id, city, login_status, failure_reason)
VALUES
(1,'2026-09-16 08:00:00','10.0.0.1','DEV-A1','Jabalpur','SUCCESS',NULL),
(2,'2026-09-16 09:50:00','10.0.0.2','DEV-B2','Indore','SUCCESS',NULL),
(4,'2026-09-16 12:55:00','10.0.0.4','DEV-D4','New Delhi','SUCCESS',NULL),
(7,'2026-09-16 13:50:00','10.0.0.7','DEV-G7','New Delhi','SUCCESS',NULL),
(7,'2026-09-16 14:02:00','10.0.0.77','DEV-UNKNOWN','Mumbai','FAILED','Invalid OTP'),
(7,'2026-09-16 14:04:00','10.0.0.77','DEV-UNKNOWN','Mumbai','FAILED','Invalid OTP'),
(7,'2026-09-16 14:06:00','10.0.0.77','DEV-UNKNOWN','Mumbai','FAILED','Invalid OTP');

-- ============================================================
-- 9. VIEWS
-- ============================================================

CREATE OR REPLACE VIEW vw_customer_account_summary AS
SELECT
    c.customer_id,
    c.customer_code,
    c.full_name,
    c.risk_profile,
    a.account_id,
    a.account_number,
    a.account_type,
    a.current_balance,
    a.daily_limit,
    a.account_status,
    b.branch_name,
    b.city AS branch_city
FROM customers c
JOIN accounts a ON a.customer_id=c.customer_id
JOIN branches b ON b.branch_id=a.branch_id;

CREATE OR REPLACE VIEW vw_transaction_risk AS
SELECT
    bt.transaction_id,
    bt.transaction_ref,
    c.customer_id,
    c.customer_code,
    c.full_name,
    a.account_number,
    bt.transaction_type,
    bt.transaction_amount,
    bt.transaction_time,
    pc.channel_name,
    m.merchant_name,
    m.risk_level AS merchant_risk,
    bt.location_city,
    bt.status,
    COALESCE(
        MAX(fa.risk_score),0
    ) AS max_risk_score,
    COUNT(fa.alert_id) AS alert_count
FROM bank_transactions bt
JOIN accounts a ON a.account_id=bt.account_id
JOIN customers c ON c.customer_id=a.customer_id
JOIN payment_channels pc ON pc.channel_id=bt.channel_id
LEFT JOIN merchants m ON m.merchant_id=bt.merchant_id
LEFT JOIN fraud_alerts fa ON fa.transaction_id=bt.transaction_id
GROUP BY
    bt.transaction_id, bt.transaction_ref, c.customer_id, c.customer_code,
    c.full_name, a.account_number, bt.transaction_type, bt.transaction_amount,
    bt.transaction_time, pc.channel_name, m.merchant_name, m.risk_level,
    bt.location_city, bt.status;

CREATE OR REPLACE VIEW vw_open_fraud_alerts AS
SELECT
    fa.alert_id,
    fa.alert_time,
    c.customer_code,
    c.full_name,
    bt.transaction_ref,
    bt.transaction_amount,
    fr.rule_code,
    fr.rule_name,
    fa.risk_score,
    fa.severity,
    fa.alert_status,
    fa.alert_message,
    e.employee_name AS assigned_to
FROM fraud_alerts fa
JOIN customers c ON c.customer_id=fa.customer_id
JOIN fraud_rules fr ON fr.rule_id=fa.rule_id
LEFT JOIN bank_transactions bt ON bt.transaction_id=fa.transaction_id
LEFT JOIN employees e ON e.employee_id=fa.assigned_employee_id
WHERE fa.alert_status IN ('OPEN','INVESTIGATING');

CREATE OR REPLACE VIEW vw_daily_customer_spend AS
SELECT
    c.customer_id,
    c.customer_code,
    c.full_name,
    DATE(bt.transaction_time) AS spend_date,
    COUNT(*) AS debit_count,
    SUM(bt.transaction_amount) AS total_debit,
    AVG(bt.transaction_amount) AS avg_debit,
    MAX(bt.transaction_amount) AS max_debit
FROM customers c
JOIN accounts a ON a.customer_id=c.customer_id
JOIN bank_transactions bt ON bt.account_id=a.account_id
WHERE bt.transaction_type='DEBIT'
  AND bt.status='SUCCESS'
GROUP BY c.customer_id, c.customer_code, c.full_name, DATE(bt.transaction_time);

CREATE OR REPLACE VIEW vw_customer_risk_dashboard AS
SELECT
    c.customer_id,
    c.customer_code,
    c.full_name,
    c.risk_profile,
    COUNT(DISTINCT fa.alert_id) AS open_alerts,
    COALESCE(SUM(
      CASE fa.severity
        WHEN 'CRITICAL' THEN 40
        WHEN 'HIGH' THEN 25
        WHEN 'MEDIUM' THEN 15
        WHEN 'LOW' THEN 5
        ELSE 0
      END),0) AS alert_points,
    COUNT(DISTINCT CASE
        WHEN ul.login_status='FAILED'
         AND ul.login_at >= NOW() - INTERVAL 30 DAY
        THEN ul.login_id END) AS failed_logins_30d,
    COUNT(DISTINCT CASE
        WHEN bt.transaction_type='DEBIT'
         AND bt.transaction_amount >= 100000
         AND bt.transaction_time >= NOW() - INTERVAL 30 DAY
        THEN bt.transaction_id END) AS large_debits_30d
FROM customers c
LEFT JOIN fraud_alerts fa
  ON fa.customer_id=c.customer_id
 AND fa.alert_status NOT IN ('FALSE_POSITIVE','CLOSED')
LEFT JOIN user_logins ul ON ul.customer_id=c.customer_id
LEFT JOIN accounts a ON a.customer_id=c.customer_id
LEFT JOIN bank_transactions bt ON bt.account_id=a.account_id
GROUP BY c.customer_id, c.customer_code, c.full_name, c.risk_profile;

-- ============================================================
-- 10. ADVANCED ANALYTICS QUERIES
-- ============================================================

-- Q1. Top customers by total successful debit value.
SELECT
    c.customer_code,
    c.full_name,
    SUM(bt.transaction_amount) AS total_debit_value
FROM customers c
JOIN accounts a ON a.customer_id=c.customer_id
JOIN bank_transactions bt ON bt.account_id=a.account_id
WHERE bt.transaction_type='DEBIT'
  AND bt.status='SUCCESS'
GROUP BY c.customer_code, c.full_name
ORDER BY total_debit_value DESC;

-- Q2. Rank customers by spending using a window function.
WITH spend AS (
    SELECT
        c.customer_id,
        c.full_name,
        SUM(bt.transaction_amount) AS total_spend
    FROM customers c
    JOIN accounts a ON a.customer_id=c.customer_id
    JOIN bank_transactions bt ON bt.account_id=a.account_id
    WHERE bt.transaction_type='DEBIT'
      AND bt.status='SUCCESS'
    GROUP BY c.customer_id, c.full_name
)
SELECT
    customer_id,
    full_name,
    total_spend,
    DENSE_RANK() OVER (ORDER BY total_spend DESC) AS spend_rank
FROM spend;

-- Q3. Transactions above the customer's average transaction amount.
WITH customer_txn AS (
    SELECT
        c.customer_id,
        c.full_name,
        bt.transaction_id,
        bt.transaction_amount,
        AVG(bt.transaction_amount) OVER (
            PARTITION BY c.customer_id
        ) AS customer_avg
    FROM customers c
    JOIN accounts a ON a.customer_id=c.customer_id
    JOIN bank_transactions bt ON bt.account_id=a.account_id
    WHERE bt.transaction_type='DEBIT'
      AND bt.status='SUCCESS'
)
SELECT *
FROM customer_txn
WHERE transaction_amount > customer_avg
ORDER BY transaction_amount DESC;

-- Q4. Detect 3+ debits in a rolling 10-minute window.
SELECT
    t1.account_id,
    t1.transaction_time AS anchor_time,
    COUNT(t2.transaction_id) AS txn_count,
    SUM(t2.transaction_amount) AS rolling_amount
FROM bank_transactions t1
JOIN bank_transactions t2
  ON t2.account_id=t1.account_id
 AND t2.transaction_type='DEBIT'
 AND t2.status='SUCCESS'
 AND t2.transaction_time BETWEEN t1.transaction_time - INTERVAL 10 MINUTE
                             AND t1.transaction_time
WHERE t1.transaction_type='DEBIT'
  AND t1.status='SUCCESS'
GROUP BY t1.account_id, t1.transaction_time
HAVING COUNT(t2.transaction_id) >= 3;

-- Q5. High-risk merchants by total transaction value.
SELECT
    m.merchant_name,
    m.category,
    COUNT(bt.transaction_id) AS txn_count,
    SUM(bt.transaction_amount) AS total_value
FROM merchants m
JOIN bank_transactions bt ON bt.merchant_id=m.merchant_id
WHERE m.risk_level='HIGH'
  AND bt.status='SUCCESS'
GROUP BY m.merchant_id, m.merchant_name, m.category
ORDER BY total_value DESC;

-- Q6. Fraud alert severity distribution.
SELECT
    severity,
    COUNT(*) AS alert_count,
    AVG(risk_score) AS avg_risk_score
FROM fraud_alerts
GROUP BY severity
ORDER BY FIELD(severity,'CRITICAL','HIGH','MEDIUM','LOW');

-- Q7. Customers with multiple open alerts.
SELECT
    c.customer_code,
    c.full_name,
    COUNT(*) AS open_alerts
FROM customers c
JOIN fraud_alerts fa ON fa.customer_id=c.customer_id
WHERE fa.alert_status IN ('OPEN','INVESTIGATING')
GROUP BY c.customer_id, c.customer_code, c.full_name
HAVING COUNT(*) >= 2
ORDER BY open_alerts DESC;

-- Q8. Failed login burst detection.
SELECT
    customer_id,
    MIN(login_at) AS window_start,
    MAX(login_at) AS window_end,
    COUNT(*) AS failed_attempts
FROM user_logins
WHERE login_status='FAILED'
  AND login_at >= NOW() - INTERVAL 30 DAY
GROUP BY customer_id, DATE(login_at), HOUR(login_at)
HAVING COUNT(*) >= 3;

-- Q9. Accounts whose transaction location differs from home location.
SELECT DISTINCT
    c.customer_code,
    c.full_name,
    a.account_number,
    bt.location_city,
    c.home_city,
    bt.transaction_ref,
    bt.transaction_amount
FROM customers c
JOIN accounts a ON a.customer_id=c.customer_id
JOIN bank_transactions bt ON bt.account_id=a.account_id
WHERE bt.status='SUCCESS'
  AND bt.location_city IS NOT NULL
  AND bt.location_city <> c.home_city;

-- Q10. Month-to-date fraud percentage.
SELECT
    COUNT(*) AS total_successful_debits,
    SUM(CASE WHEN fa.alert_id IS NOT NULL THEN 1 ELSE 0 END) AS flagged_debits,
    ROUND(
      100 * SUM(CASE WHEN fa.alert_id IS NOT NULL THEN 1 ELSE 0 END)
      / NULLIF(COUNT(*),0), 2
    ) AS flagged_percentage
FROM bank_transactions bt
LEFT JOIN fraud_alerts fa ON fa.transaction_id=bt.transaction_id
WHERE bt.transaction_type='DEBIT'
  AND bt.status='SUCCESS'
  AND bt.transaction_time >= DATE_FORMAT(CURRENT_DATE,'%Y-%m-01');

-- Q11. Cumulative spend by customer.
SELECT
    c.customer_code,
    c.full_name,
    bt.transaction_time,
    bt.transaction_amount,
    SUM(bt.transaction_amount) OVER (
      PARTITION BY c.customer_id
      ORDER BY bt.transaction_time, bt.transaction_id
      ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS cumulative_spend
FROM customers c
JOIN accounts a ON a.customer_id=c.customer_id
JOIN bank_transactions bt ON bt.account_id=a.account_id
WHERE bt.transaction_type='DEBIT'
  AND bt.status='SUCCESS'
ORDER BY c.customer_code, bt.transaction_time;

-- Q12. Top 3 transactions per customer.
WITH ranked_txns AS (
    SELECT
        c.customer_id,
        c.full_name,
        bt.transaction_ref,
        bt.transaction_amount,
        ROW_NUMBER() OVER (
           PARTITION BY c.customer_id
           ORDER BY bt.transaction_amount DESC
        ) AS rn
    FROM customers c
    JOIN accounts a ON a.customer_id=c.customer_id
    JOIN bank_transactions bt ON bt.account_id=a.account_id
    WHERE bt.transaction_type='DEBIT'
      AND bt.status='SUCCESS'
)
SELECT *
FROM ranked_txns
WHERE rn <= 3
ORDER BY customer_id, rn;

-- Q13. Daily transaction volume and day-over-day growth.
WITH daily AS (
    SELECT
        DATE(transaction_time) AS txn_date,
        COUNT(*) AS txn_count,
        SUM(transaction_amount) AS txn_value
    FROM bank_transactions
    WHERE status='SUCCESS'
    GROUP BY DATE(transaction_time)
)
SELECT
    txn_date,
    txn_count,
    txn_value,
    LAG(txn_value) OVER (ORDER BY txn_date) AS previous_day_value,
    ROUND(
      100 * (txn_value - LAG(txn_value) OVER (ORDER BY txn_date))
      / NULLIF(LAG(txn_value) OVER (ORDER BY txn_date),0), 2
    ) AS growth_pct
FROM daily
ORDER BY txn_date;

-- Q14. Alert rate by payment channel.
SELECT
    pc.channel_name,
    COUNT(bt.transaction_id) AS total_txns,
    COUNT(fa.alert_id) AS flagged_txns,
    ROUND(100 * COUNT(fa.alert_id) / NULLIF(COUNT(bt.transaction_id),0),2) AS alert_rate_pct
FROM payment_channels pc
LEFT JOIN bank_transactions bt ON bt.channel_id=pc.channel_id
LEFT JOIN fraud_alerts fa ON fa.transaction_id=bt.transaction_id
GROUP BY pc.channel_id, pc.channel_name
ORDER BY alert_rate_pct DESC;

-- Q15. Customers whose current risk profile disagrees with recent alert volume.
SELECT
    c.customer_code,
    c.full_name,
    c.risk_profile,
    COUNT(fa.alert_id) AS recent_alerts,
    SUM(CASE WHEN fa.severity IN ('HIGH','CRITICAL') THEN 1 ELSE 0 END) AS severe_alerts
FROM customers c
LEFT JOIN fraud_alerts fa
  ON fa.customer_id=c.customer_id
 AND fa.alert_time >= NOW() - INTERVAL 30 DAY
GROUP BY c.customer_id, c.customer_code, c.full_name, c.risk_profile
HAVING severe_alerts >= 2
    OR (c.risk_profile='LOW' AND recent_alerts >= 3)
ORDER BY severe_alerts DESC, recent_alerts DESC;

-- Q16. Identify repeated transactions on the same beneficiary.
SELECT
    b.beneficiary_name,
    COUNT(*) AS txn_count,
    SUM(bt.transaction_amount) AS total_value
FROM beneficiaries b
JOIN bank_transactions bt ON bt.beneficiary_id=b.beneficiary_id
WHERE bt.transaction_type='DEBIT'
  AND bt.status='SUCCESS'
GROUP BY b.beneficiary_id, b.beneficiary_name
HAVING COUNT(*) >= 2
ORDER BY total_value DESC;

-- Q17. Account balance vs. loan outstanding.
SELECT
    c.customer_code,
    c.full_name,
    SUM(a.current_balance) AS total_balance,
    SUM(l.outstanding_amount) AS loan_outstanding,
    ROUND(
      SUM(a.current_balance) / NULLIF(SUM(l.outstanding_amount),0), 2
    ) AS liquidity_to_loan_ratio
FROM customers c
LEFT JOIN accounts a ON a.customer_id=c.customer_id
LEFT JOIN loans l ON l.customer_id=c.customer_id AND l.status='ACTIVE'
GROUP BY c.customer_id, c.customer_code, c.full_name
ORDER BY liquidity_to_loan_ratio DESC;

-- Q18. Fraud-alert audit trail.
SELECT
    fa.alert_id,
    fa.alert_time,
    c.full_name,
    fr.rule_code,
    fr.rule_name,
    fa.severity,
    fa.risk_score,
    fa.alert_status,
    fa.alert_message
FROM fraud_alerts fa
JOIN customers c ON c.customer_id=fa.customer_id
JOIN fraud_rules fr ON fr.rule_id=fa.rule_id
ORDER BY fa.alert_time DESC;

-- ============================================================
-- 11. EVENT SCHEDULER
-- ============================================================

SET GLOBAL event_scheduler = ON;

DELIMITER $$

CREATE EVENT ev_generate_daily_fraud_summary
ON SCHEDULE EVERY 1 DAY
STARTS (CURRENT_DATE + INTERVAL 1 DAY + INTERVAL 5 MINUTE)
DO
BEGIN
    INSERT INTO daily_fraud_summary
    (summary_date, total_transactions, total_value,
     flagged_transactions, flagged_value, confirmed_fraud, high_risk_customers)
    SELECT
        CURRENT_DATE - INTERVAL 1 DAY,
        COUNT(*),
        COALESCE(SUM(bt.transaction_amount),0),
        COUNT(fa.alert_id),
        COALESCE(SUM(CASE WHEN fa.alert_id IS NOT NULL THEN bt.transaction_amount ELSE 0 END),0),
        COUNT(DISTINCT CASE WHEN fa.alert_status='CONFIRMED_FRAUD' THEN fa.alert_id END),
        COUNT(DISTINCT CASE WHEN fa.severity IN ('HIGH','CRITICAL') THEN fa.customer_id END)
    FROM bank_transactions bt
    LEFT JOIN fraud_alerts fa ON fa.transaction_id=bt.transaction_id
    WHERE DATE(bt.transaction_time)=CURRENT_DATE - INTERVAL 1 DAY
    ON DUPLICATE KEY UPDATE
        total_transactions=VALUES(total_transactions),
        total_value=VALUES(total_value),
        flagged_transactions=VALUES(flagged_transactions),
        flagged_value=VALUES(flagged_value),
        confirmed_fraud=VALUES(confirmed_fraud),
        high_risk_customers=VALUES(high_risk_customers),
        generated_at=NOW();
END$$

DELIMITER ;

-- ============================================================
-- 12. DEMONSTRATION CALLS
-- ============================================================

-- Calculate a customer risk score:
-- CALL sp_customer_risk_score(7, @score);
-- SELECT @score AS customer_risk_score;

-- Produce a daily report:
-- CALL sp_daily_fraud_report('2026-09-16');

-- Freeze a suspicious account:
-- CALL sp_freeze_account(7, 1, 2, 'Temporary freeze for critical fraud investigation');

-- Transfer funds safely:
-- CALL sp_transfer_funds(1, 3, 1000, 1, '10.0.0.1', 'DEV-A1', 'Jabalpur', @ref);
-- SELECT @ref AS transfer_reference;

-- ============================================================
-- 13. EXPLORATION / ADMIN QUERIES
-- ============================================================

-- SHOW TABLES;
-- SHOW TRIGGERS;
-- SHOW PROCEDURE STATUS WHERE Db='banking_fraud_detection';
-- SHOW EVENTS;
-- SELECT * FROM vw_open_fraud_alerts;
-- SELECT * FROM vw_customer_risk_dashboard;
-- SELECT * FROM daily_fraud_summary;
-- EXPLAIN ANALYZE SELECT * FROM vw_open_fraud_alerts;

-- ============================================================
-- END OF PROJECT
-- ============================================================
