require "rails_helper"

RSpec.describe "Api::V1::Csrf", type: :request do
  it "entrega el token CSRF para las peticiones del backoffice" do
    get "/api/v1/csrf"

    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.dig("data", "csrf_token")).to be_present
  end
end
