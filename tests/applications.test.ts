import assert from "node:assert/strict";
import { test } from "node:test";
import { foldText, FOLD_FROM, FOLD_TO, formatGsm, normalizeGsm, parseApplication, phoneQuery } from "../lib/applications";

const valid = { fullName: "Ayşe  Yılmaz", phone: "0530 137 47 16", category: "Kafe", address: "Mardin, Artuklu, 1. Cadde No:2", note: "" };

test("geçerli cep numaraları aynı biçime çevrilir", () => {
  for (const input of ["05301374716", "5301374716", "+90 530 137 47 16", "0090 530 137 4716", "(0530) 137-47-16", "90.530.137.47.16"]) {
    assert.equal(normalizeGsm(input), "905301374716", input);
  }
});

test("geçersiz numaralar reddedilir", () => {
  for (const input of ["", "0482 213 00 00", "0530 137 47 1", "053013747160", "0530abc1374716", "+1 530 137 4716"]) {
    assert.equal(normalizeGsm(input), null, input);
  }
});

test("numara okunur biçimde gösterilir", () => assert.equal(formatGsm("905301374716"), "0530 137 47 16"));

test("arama Türkçe karakterleri yok sayar", () => {
  assert.equal(foldText("IŞIL ÇİĞDEM Güneş"), "isil cigdem gunes");
  assert.equal(FOLD_FROM.length, FOLD_TO.length);
});

test("telefon araması öneki atar", () => {
  assert.equal(phoneQuery("0530 137"), "530137");
  assert.equal(phoneQuery("+90 530"), "530");
  assert.equal(phoneQuery("4716"), "4716");
  assert.equal(phoneQuery("No 12"), null);
});

test("geçerli form temizlenir", () => {
  const result = parseApplication(valid);
  assert.ok("data" in result);
  assert.equal(result.data.fullName, "Ayşe Yılmaz");
  assert.equal(result.data.phone, "905301374716");
});

test("boş formda dört zorunlu alan hata verir", () => {
  const result = parseApplication({ fullName: "", phone: "", category: "", address: "", note: "" });
  assert.ok("errors" in result);
  assert.deepEqual(Object.keys(result.errors).sort(), ["address", "category", "fullName", "phone"]);
});

test("listede olmayan kategori reddedilir", () => {
  assert.ok("errors" in parseApplication({ ...valid, category: "Uydurma" }));
});
