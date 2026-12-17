import { mockDataAppQuery } from "@metabase/embedding-sdk-react/testing";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { movieCount } from "../metabase.queries";
import { renderWithProviders } from "../test/render";

import { MovieCount } from "./MovieCount";

it("shows the movie count KPI", async () => {
  renderWithProviders(<MovieCount />, {
    dataAppQueries: [mockDataAppQuery(movieCount, [{ movies: 1000 }])],
    StaticQuestion: () => <p>Movie count KPI</p>,
  });

  expect(screen.getByRole("heading", { name: "Number of movies" })).toBeInTheDocument();
  expect(await screen.findByText("Movie count KPI")).toBeInTheDocument();
});
