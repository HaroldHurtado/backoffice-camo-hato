require "rails_helper"

RSpec.describe "Api::V1::Auth::Sessions", type: :request do
  let(:user) { create(:user, email: "harold@example.com", password: "Password123!") }

  def login(password: "Password123!")
    post "/api/v1/auth/session",
         params: { user: { email: user.email, password: password } },
         as: :json
  end

  describe "GET /api/v1/auth/session" do
    it "responde 401 sin sesión" do
      get "/api/v1/auth/session"

      expect(response).to have_http_status(:unauthorized)
      expect(response.parsed_body["errors"]).to include("Debes iniciar sesión")
    end
  end

  describe "POST /api/v1/auth/session" do
    it "inicia sesión con credenciales válidas" do
      login

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body.dig("data", "user", "email")).to eq(user.email)
      expect(response.parsed_body.dig("data", "user")).not_to have_key("encrypted_password")
    end

    it "mantiene la sesión en la siguiente petición" do
      login
      get "/api/v1/auth/session"

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body.dig("data", "user", "id")).to eq(user.id)
    end

    it "rechaza una contraseña incorrecta" do
      login(password: "incorrecta")

      expect(response).to have_http_status(:unauthorized)
      expect(response.parsed_body["errors"]).to include("Email o contraseña inválidos")
    end

    it "rechaza un email inexistente" do
      post "/api/v1/auth/session",
           params: { user: { email: "nadie@example.com", password: "Password123!" } },
           as: :json

      expect(response).to have_http_status(:unauthorized)
    end
  end

  describe "DELETE /api/v1/auth/session" do
    it "cierra la sesión" do
      login
      delete "/api/v1/auth/session"

      expect(response).to have_http_status(:no_content)

      get "/api/v1/auth/session"
      expect(response).to have_http_status(:unauthorized)
    end
  end
end
