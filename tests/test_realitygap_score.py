from ai_engine.realitygap_score import calculate_realitygap_score


# Test 1: Normal calculation
result = calculate_realitygap_score(
    promised_target=10000,
    verified_delivery=6000,
    official_reported_delivery=7500
)

print("Test 1: Normal calculation")
print(result.model_dump())


# Test 2: Missing independent verification
result = calculate_realitygap_score(
    promised_target=10000,
    verified_delivery=None,
    official_reported_delivery=7500
)

print("\nTest 2: Missing verification")
print(result.model_dump())


# Test 3: Delivery exceeds target
result = calculate_realitygap_score(
    promised_target=10000,
    verified_delivery=12000
)

print("\nTest 3: Overdelivery")
print(result.model_dump())