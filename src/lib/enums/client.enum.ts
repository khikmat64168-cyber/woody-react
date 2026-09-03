/**
 * ┌─────────┐
 *  │ PHASE 0 │ ─── KOD KETMA-KETLIK OQIMI
 *  └─────────┘
 *  ─── KOD TAHLILI ──────────────────────────────────────────────────
 *  Bu fayl Member uchun enum ta'riflarini saqlaydi. MemberType
 *  va MemberStatus enumlari schema, service va controllerlarda
 *  ishlatiladi. PHASE 0 — barcha qatlamlar uchun asosiy
 *  ma'lumotnoma bo'lib xizmat qiladi.
 *  ──────────────────────────────────────────────────────────────────
 */

export enum ClientType {
  CLIENT = 'CLIENT',
  SHOP = 'SHOP',
}

export enum ClientStatus {
  ACTIVE = 'ACTIVE',
  DELETED = 'DELETED',
  BLOCKED = 'BLOCKED',
}

export enum ClientGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  ' ' = ' ',
}
