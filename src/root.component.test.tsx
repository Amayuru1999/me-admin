import { render } from "@testing-library/react";
import Root from "./root.component";

describe("Root component", () => {
  it("renders the admin registration workspace", () => {
    const { getByText } = render(
      <Root
        name="Admin Workspace"
        currentUser={{
          name: "Noah Perera",
          email: "noah.perera@example.com",
          role: "admin",
        }}
      />
    );

    expect(getByText(/registration administration/i)).toBeInTheDocument();
    expect(getByText(/registered users/i)).toBeInTheDocument();
    expect(getByText(/authenticated admin/i)).toBeInTheDocument();
    expect(getByText(/ariana gomez/i)).toBeInTheDocument();
  });
});
