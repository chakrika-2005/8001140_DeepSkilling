-- ============================================
-- Scenario 1: UpdateCustomerLastModified
-- ============================================
CREATE OR REPLACE TRIGGER UpdateCustomerLastModified
BEFORE UPDATE ON Customers
FOR EACH ROW
BEGIN
    :NEW.LastModified := SYSDATE;
END;
/


-- ============================================
-- Scenario 2: LogTransaction
-- ============================================
CREATE OR REPLACE TRIGGER LogTransaction
AFTER INSERT ON Transactions
FOR EACH ROW
BEGIN
    INSERT INTO AuditLog (TransactionID, AccountID, Amount, TransactionType, LoggedAt)
    VALUES (:NEW.TransactionID, :NEW.AccountID, :NEW.Amount, :NEW.TransactionType, SYSDATE);
END;
/


-- ============================================
-- Scenario 3: CheckTransactionRules
-- ============================================
CREATE OR REPLACE TRIGGER CheckTransactionRules
BEFORE INSERT ON Transactions
FOR EACH ROW
DECLARE
    v_balance NUMBER;
BEGIN
    SELECT Balance INTO v_balance FROM Accounts WHERE AccountID = :NEW.AccountID;

    IF :NEW.TransactionType = 'Withdrawal' AND :NEW.Amount > v_balance THEN
        RAISE_APPLICATION_ERROR(-20003, 'Withdrawal exceeds available balance');
    END IF;

    IF :NEW.TransactionType = 'Deposit' AND :NEW.Amount <= 0 THEN
        RAISE_APPLICATION_ERROR(-20004, 'Deposit amount must be positive');
    END IF;
END;
/


-- ============================================
-- TEST 1: UpdateCustomerLastModified
-- ============================================
UPDATE Customers SET Balance = Balance + 100 WHERE CustomerID = 1;

SELECT CustomerID, LastModified FROM Customers WHERE CustomerID = 1;


-- ============================================
-- TEST 2: LogTransaction
-- ============================================
INSERT INTO Transactions (TransactionID, AccountID, TransactionDate, Amount, TransactionType)
VALUES (3, 1, SYSDATE, 500, 'Deposit');

SELECT * FROM AuditLog;


-- ============================================
-- TEST 3: CheckTransactionRules (this one SHOULD fail with an error)
-- ============================================
INSERT INTO Transactions (TransactionID, AccountID, TransactionDate, Amount, TransactionType)
VALUES (4, 1, SYSDATE, 999999, 'Withdrawal');