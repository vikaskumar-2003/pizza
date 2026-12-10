
// import { describe, it } from "node:test";
// import assert from "node:assert";
// import { calculatedDiscount } from "./src/utils.js";

// describe("App", () => {
//     it("should return correct discount amount", () => {
//         const discount = calculatedDiscount(100, 10);

//         assert.strictEqual(discount, 10);
//     });
// });
 
import { describe, it, expect } from "@jest/globals";
import { calculatedDiscount } from "./src/utils.js";
import request from "supertest";
import app from "./src/app.js";

describe.skip("App", () => {
    it("should return correct discount amount", () => {
        const discount = calculatedDiscount(100, 10);

        expect(discount).toBe(10);
    });

    it("should return 200 status code",async()=>{
      const response= await request(app).get('/').send()
      expect(response.statusCode).toBe(200)
    })
});