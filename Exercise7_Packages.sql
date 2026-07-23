-- ============================================
-- Scenario 1: GenerateMonthlyStatements
-- ============================================
DECLARE
    CURSOR GenerateMonthlyStatements IS
        SELECT t.TransactionID, t.AccountID, a.CustomerID, t.Amount, t.TransactionType, t.TransactionDate
        FROM Transactions t
        JOIN Accounts a ON t.AccountID = a.AccountID
        WHERE EXTRACT(MONTH FROM t.TransactionDate) = EXTRACT(MONTH FROM SYSDATE)
          AND EXTRACT(YEAR FROM t.TransactionDate) = EXTRACT(YEAR FROM SYSDATE);

    v_txn GenerateMonthlyStatements%ROWTYPE;
BEGIN
    OPEN GenerateMonthlyStatements;
    LOOP
        FETCH GenerateMonthlyStatements INTO v_txn;
        EXIT WHEN GenerateMonthlyStatements%NOTFOUND;

        DBMS_OUTPUT.PUT_LINE('Statement -> CustomerID: ' || v_txn.CustomerID ||
                              ' | Txn: ' || v_txn.TransactionType ||
                              ' | Amount: ' || v_txn.Amount ||
                              ' | Date: ' || TO_CHAR(v_txn.TransactionDate, 'DD-MON-YYYY'));
    END LOOP;
    CLOSE GenerateMonthlyStatements;
END;
/


-- ============================================
-- Scenario 2: ApplyAnnualFee
-- ============================================
DECLARE
    CURSOR ApplyAnnualFee IS
        SELECT AccountID, Balance FROM Accounts;
    v_acc ApplyAnnualFee%ROWTYPE;
    v_fee NUMBER := 25; -- flat annual fee
BEGIN
    OPEN ApplyAnnualFee;
    LOOP
        FETCH ApplyAnnualFee INTO v_acc;
        EXIT WHEN ApplyAnnualFee%NOTFOUND;

        UPDATE Accounts
        SET Balance = Balance - v_fee
        WHERE AccountID = v_acc.AccountID;

        DBMS_OUTPUT.PUT_LINE('Annual fee deducted from AccountID: ' || v_acc.AccountID);
    END LOOP;
    CLOSE ApplyAnnualFee;
    COMMIT;
END;
/


-- ============================================
-- Scenario 3: UpdateLoanInterestRates
-- ============================================
DECLARE
    CURSOR UpdateLoanInterestRates IS
        SELECT LoanID, InterestRate FROM Loans;
    v_loan UpdateLoanInterestRates%ROWTYPE;
    v_new_policy_rate NUMBER := 6; -- example new fixed policy rate
BEGIN
    OPEN UpdateLoanInterestRates;
    LOOP
        FETCH UpdateLoanInterestRates INTO v_loan;
        EXIT WHEN UpdateLoanInterestRates%NOTFOUND;

        UPDATE Loans
        SET InterestRate = v_new_policy_rate
        WHERE LoanID = v_loan.LoanID;

        DBMS_OUTPUT.PUT_LINE('LoanID ' || v_loan.LoanID || ' interest rate updated to ' || v_new_policy_rate || '%');
    END LOOP;
    CLOSE UpdateLoanInterestRates;
    COMMIT;
END;
/
SELECT AccountID, Balance FROM Accounts;
SELECT LoanID, InterestRate FROM Loans;