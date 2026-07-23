-- ============================================
-- Scenario 1: Apply 1% loan discount for customers above 60
-- ============================================
BEGIN
    FOR cust IN (SELECT CustomerID, DOB FROM Customers) LOOP
        IF TRUNC(MONTHS_BETWEEN(SYSDATE, cust.DOB) / 12) > 60 THEN
            UPDATE Loans
            SET InterestRate = InterestRate - (InterestRate * 0.01)
            WHERE CustomerID = cust.CustomerID;

            DBMS_OUTPUT.PUT_LINE('Discount applied for CustomerID: ' || cust.CustomerID);
        END IF;
    END LOOP;
    COMMIT;
END;
/


-- ============================================
-- Scenario 2: Mark customers as VIP if balance > $10,000
-- ============================================
BEGIN
    FOR cust IN (SELECT CustomerID, Balance FROM Customers) LOOP
        IF cust.Balance > 10000 THEN
            UPDATE Customers
            SET IsVIP = 'Y'
            WHERE CustomerID = cust.CustomerID;

            DBMS_OUTPUT.PUT_LINE('CustomerID ' || cust.CustomerID || ' marked as VIP');
        END IF;
    END LOOP;
    COMMIT;
END;
/


-- ============================================
-- Scenario 3: Remind customers whose loans are due within 30 days
-- ============================================
BEGIN
    FOR l IN (
        SELECT LoanID, CustomerID, EndDate
        FROM Loans
        WHERE EndDate BETWEEN SYSDATE AND SYSDATE + 30
    ) LOOP
        DBMS_OUTPUT.PUT_LINE('Reminder: LoanID ' || l.LoanID ||
                              ' for CustomerID ' || l.CustomerID ||
                              ' is due on ' || TO_CHAR(l.EndDate, 'DD-MON-YYYY'));
    END LOOP;
END;
/