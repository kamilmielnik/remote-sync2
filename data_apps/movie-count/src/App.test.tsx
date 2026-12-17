import { mockDataAppQuery } from "@metabase/embedding-sdk-react/testing";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";

import App from "./App";
import { movieCount } from "./metabase.queries";
import { renderWithProviders } from "./test/render";

it("renders the page with the movie count panel", async () => {
  renderWithProviders(<App />, {
    dataAppQueries: [mockDataAppQuery(movieCount, [{ movies: 1000 }])],
    StaticQuestion: () => <p>Movie count KPI</p>,
  });

  expect(screen.getByRole("heading", { name: "Pagila movies" })).toBeInTheDocument();
  expect(await screen.findByText("Movie count KPI")).toBeInTheDocument();
});
