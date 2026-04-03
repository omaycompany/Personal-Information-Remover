import unittest

from pir import mask_sensitive_info


class PersonalInformationRemoverTests(unittest.TestCase):
    def test_masks_email(self) -> None:
        text = "Contact john.doe@example.com for details."
        out = mask_sensitive_info(text)
        self.assertEqual(out, "Contact [EMAIL REMOVED] for details.")

    def test_masks_phone(self) -> None:
        text = "Call me at +1 (415) 555-2671 tomorrow."
        out = mask_sensitive_info(text)
        self.assertEqual(out, "Call me at [PHONE REMOVED] tomorrow.")

    def test_masks_credit_card_luhn_valid(self) -> None:
        text = "Card number: 4111 1111 1111 1111"
        out = mask_sensitive_info(text)
        self.assertEqual(out, "Card number: [CARD REMOVED]")

    def test_keeps_non_card_digit_sequence(self) -> None:
        text = "Order ref: 1234 5678 9012 3456"
        out = mask_sensitive_info(text)
        self.assertEqual(out, text)

    def test_masks_mixed_in_one_prompt(self) -> None:
        text = (
            "My email is jane@site.org, phone 555-444-3322, "
            "and card 4242-4242-4242-4242."
        )
        out = mask_sensitive_info(text)
        self.assertEqual(
            out,
            "My email is [EMAIL REMOVED], phone [PHONE REMOVED], "
            "and card [CARD REMOVED].",
        )


if __name__ == "__main__":
    unittest.main()
