-- Boxing Day cards need no migration: shared_cards.occasion is plain text
-- with no check constraint, so 'boxing-day' stores directly. This file is
-- kept as documentation only; running it is optional and harmless.
comment on column public.shared_cards.occasion is 'Card occasion: christmas or boxing-day';
