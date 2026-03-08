import { jest } from "@jest/globals";
import { getSpendingDashboard } from "../controllers/Reports/LocalSpending.js";

describe("GET /api/reports/spending", () => {

  test("should return 401 if user is not authenticated", async () => {

    const req = {
      userId: null,
      query: {},
    };

    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    const next = jest.fn();

    await getSpendingDashboard(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      ok: false,
      message: "Unauthorized",
    });

  });

});