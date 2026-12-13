  /* 00a-i18n-uk.js — українські тексти (основна мова, джерело правди).
     Ключ = «екран.що», напр. 'common.save'. Кожен ключ тут МАЄ мати пару
     в 00b-i18n-en.js — це перевіряє tools/i18n-check.js (npm run check).
     Множина — об'єктом {one, few, many, other}: 1 крок · 2 кроки · 5 кроків · 1,5 кроку. */
  i18n.add('uk', {
    'lang.uk':'Українська',
    'lang.en':'English',
    'common.save':'Зберегти',
    'common.cancel':'Скасувати',
    'common.delete':'Видалити',
    'steps.count':{ one:'{n} крок', few:'{n} кроки', many:'{n} кроків', other:'{n} кроку' }
  });
