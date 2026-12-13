require "rails_helper"

RSpec.describe "Api::V1::Health", type: :request do
  it "devuelve el estado de la API" do
    get "/api/v1/health"

    expect(response).to have_http_status(:ok)

    body = response.parsed_body
    expect(body.dig("data", "status")).to eq("ok")
    expect(body.dig("data", "app")).to eq("BackofficeCamoHato")
  end
end
