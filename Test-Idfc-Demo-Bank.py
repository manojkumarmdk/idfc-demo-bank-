from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

# IDFC Demo Bank - Selenium Automation Test
# Author: R Manoj Kumar - QA Engineer
# Demo Site: IDFC Demo Bank (Built for Selenium Practice)

driver = webdriver.Chrome()
driver.maximize_window()

# Open Demo Site - REPLACE with your GitHub Pages link after pushing
driver.get("https://manojkumarmdk7.github.io/idfc-demo-bank/")

print("=== Test 1: Login with Valid Credentials ===")
driver.find_element(By.ID, "username").send_keys("manoj")
driver.find_element(By.ID, "password").send_keys("pass123")
driver.find_element(By.ID, "loginBtn").click()
time.sleep(1)

welcome = driver.find_element(By.ID, "welcomeMsg").text
assert "Welcome Manoj" in welcome, "Login Failed!"
print("PASS: Login Test - Welcome Manoj visible")

print("=== Test 2: Fund Transfer - Valid ===")
driver.find_element(By.ID, "transferBtn").click()
time.sleep(0.5)
driver.find_element(By.ID, "toAccount").send_keys("9876543210")
driver.find_element(By.ID, "amount").send_keys("10000")
driver.find_element(By.ID, "otp").send_keys("123456")
driver.find_element(By.ID, "transferSubmitBtn").click()
time.sleep(1)

success = driver.find_element(By.ID, "transferSuccess").text
assert "Transfer Successful" in success, "Transfer Failed!"
print("PASS: Fund Transfer Test - Transfer Successful!")

print("=== Test 3: Negative - Wrong OTP Should Fail ===")
driver.get("https://manojkumarmdk7.github.io/idfc-demo-bank/")
driver.find_element(By.ID, "username").send_keys("manoj")
driver.find_element(By.ID, "password").send_keys("pass123")
driver.find_element(By.ID, "loginBtn").click()
time.sleep(1)
driver.find_element(By.ID, "transferBtn").click()
time.sleep(0.5)
driver.find_element(By.ID, "toAccount").send_keys("9876543210")
driver.find_element(By.ID, "amount").send_keys("10000")
driver.find_element(By.ID, "otp").send_keys("000000")  # Wrong OTP
driver.find_element(By.ID, "transferSubmitBtn").click()
time.sleep(1)
error = driver.find_element(By.ID, "transferError").text
assert "Invalid OTP" in error, "Negative Test Failed!"
print("PASS: Negative Test - Invalid OTP correctly blocked")

print("\nAll 3 Tests Passed! ✅")
driver.quit()
