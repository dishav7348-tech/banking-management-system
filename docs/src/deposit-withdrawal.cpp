#include <iostream>
#include <iomanip>
#include <string>

struct Account {
    int id;
    std::string ownerName;
    double balance;
};

bool deposit(Account& account, double amount) {
    if (amount <= 0) {
        std::cout << "Error: Deposit amount must be greater than 0.\n";
        return false;
    }
    account.balance += amount;
    std::cout << std::fixed << std::setprecision(2)
              << "Deposited " << amount << ". New balance: " << account.balance << "\n";
    return true;
}

bool withdraw(Account& account, double amount) {
    if (amount <= 0) {
        std::cout << "Error: Withdrawal amount must be greater than 0.\n";
        return false;
    }
    if (amount > account.balance) {
        std::cout << "Error: Insufficient funds. Current balance: "
                  << std::fixed << std::setprecision(2) << account.balance << "\n";
        return false;
    }
    account.balance -= amount;
    std::cout << std::fixed << std::setprecision(2)
              << "Withdrew " << amount << ". New balance: " << account.balance << "\n";
    return true;
}

int main() {
    Account acc{101, "Jeevan", 1000.00};

    std::cout << "Account: " << acc.ownerName << " (ID: " << acc.id << ")\n";
    std::cout << "Starting Balance: " << std::fixed << std::setprecision(2) << acc.balance << "\n\n";

    deposit(acc, 500.00);
    withdraw(acc, 200.00);
    withdraw(acc, 2000.00); // Triggers insufficient funds check

    return 0;
}