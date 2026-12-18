# Log secret redactor — build notes

Order is the whole design: keys first, then
emails, then cards, because a token can hold
an email-shaped tail and a card-shaped run
of digits. Three global replaces over the
whole file, no line splitting and no trimming,
so every non-sensitive byte survives exactly.
Latin-1 reading keeps the round trip exact
even when a log line is not valid UTF-8.
Revision: example line re-checked by hand.
