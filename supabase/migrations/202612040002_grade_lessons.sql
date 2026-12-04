alter table public.quiz_attempts
  drop constraint quiz_attempts_lesson_id_check,
  add constraint quiz_attempts_lesson_id_check
    check (lesson_id in (
      'greetings',
      'colors',
      'classroom',
      'animals',
      'family',
      'abilities',
      'daily',
      'school-subjects',
      'food',
      'past-holiday',
      'neighborhood',
      'comparatives',
      'healthy-habits',
      'connectors',
      'environment',
      'first-conditional',
      'travel',
      'reported-speech',
      'community',
      'passive',
      'independent-learning',
      'perfect',
      'careers',
      'complex-sentences'
    ));
