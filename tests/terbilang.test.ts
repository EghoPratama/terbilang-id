import { describe, expect, it } from 'vitest';
import { terbilang } from '../src';

describe('terbilang', () => {
  it('should convert single digit number', () => {
    expect(terbilang(1)).toBe('satu');
  });

  it('should convert belasan number', () => {
    expect(terbilang(15)).toBe('lima belas');
  });

  it('should convert puluhan number', () => {
    expect(terbilang(42)).toBe(
      'empat puluh dua'
    );
  });

  it('should convert ratusan number', () => {
    expect(terbilang(125)).toBe(
      'seratus dua puluh lima'
    );
  });

  it('should convert ribuan number', () => {
    expect(terbilang(12500)).toBe(
      'dua belas ribu lima ratus'
    );
  });

  it('should convert jutaan number', () => {
    expect(terbilang(1500000)).toBe(
      'satu juta lima ratus ribu'
    );
  });

  it('should convert miliar number', () => {
    expect(terbilang(1500000000)).toBe(
      'satu miliar lima ratus juta'
    );
  });

  it('should convert triliun number', () => {
    expect(terbilang(1000000000000)).toBe(
      'satu triliun'
    );
  });

  it('should support negative number', () => {
    expect(terbilang(-99)).toBe(
      'minus sembilan puluh sembilan'
    );
  });

  it('should support decimal number', () => {
    expect(terbilang(12.5)).toBe(
      'dua belas koma lima'
    );
  });

  it('should support uppercase casing', () => {
    expect(
      terbilang(1000, {
        casing: 'upper',
      })
    ).toBe('SERIBU');
  });

  it('should support capitalize casing', () => {
    expect(
      terbilang(1000, {
        casing: 'capitalize',
      })
    ).toBe('Seribu');
  });

  it('should return zero correctly', () => {
    expect(terbilang(0)).toBe('nol');
  });

  it('should return error for huge number', () => {
    expect(
      terbilang(1000000000000000000)
    ).toContain('angka terlalu besar');
  });
});