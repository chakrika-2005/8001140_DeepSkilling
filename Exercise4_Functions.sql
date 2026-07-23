CREATE OR REPLACE PROCEDURE TransferFunds (
    p_from_account IN NUMBER,
    p_to_account   IN NUMBER,
    p_amount       IN NUMBER
) IS
    v_from_balance NUMBER;
BEGIN
    SELECT Balance INTO v_from_balance FROM Accounts WHERE AccountID = p_from_account;

    IF v_from_balance >= p_amount THEN
        UPDATE Accounts SET Balance = Balance - p_amount WHERE AccountID = p_from_account;
        UPDATE Accounts SET Balance = Balance + p_amount WHERE AccountID = p_to_account;
        COMMIT;
        DBMS_OUTPUT.PUT_LINE('Transfer of ' || p_amount || ' completed.');
    ELSE
        DBMS_OUTPUT.PUT_LINE('Transfer failed: insufficient balance.');
    END IF;
END;
/
 SELECT object_name, status FROM user_objects WHERE object_name = 'TRANSFERFUNDS';
 BEGIN
    TransferFunds(2, 1, 999999);
END;
/