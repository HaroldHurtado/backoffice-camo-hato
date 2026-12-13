require "rails_helper"

RSpec.describe "Api::V1::Auth::ApiTokens", type: :request do
  let(:user) { create(:user, email: "movil@example.com", password: "Password123!") }

  def login(password: "Password123!")
    post "/api/v1/auth/api_token",
         params: { user: { email: user.email, password: password } },
         as: :json
  end

  def token_from_login
    login
    response.parsed_body.dig("data", "token")
  end

  describe "POST /api/v1/auth/api_token" do
    it "entrega un token con credenciales válidas" do
      login

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body.dig("data", "token")).to be_present
      expect(response.parsed_body.dig("data", "user", "email")).to eq(user.email)
    end

    it "registra el acceso (trackable)" do
      expect { login }.to change { user.reload.sign_in_count }.by(1)
    end

    it "rechaza credenciales inválidas" do
      login(password: "incorrecta")

      expect(response).to have_http_status(:unauthorized)
      expect(response.parsed_body["errors"]).to include("Email o contraseña inválidos")
    end
  end

  describe "GET /api/v1/auth/api_token" do
    it "devuelve el usuario dueño del token" do
      token = token_from_login

      get "/api/v1/auth/api_token", headers: { "Authorization" => "Bearer #{token}" }

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body.dig("data", "user", "id")).to eq(user.id)
    end

    it "responde 401 sin token" do
      get "/api/v1/auth/api_token"

      expect(response).to have_http_status(:unauthorized)
    end

    it "responde 401 con token inválido" do
      get "/api/v1/auth/api_token", headers: { "Authorization" => "Bearer token-invalido" }

      expect(response).to have_http_status(:unauthorized)
    end
  end

  describe "DELETE /api/v1/auth/api_token" do
    it "revoca el token" do
      token = token_from_login

      delete "/api/v1/auth/api_token", headers: { "Authorization" => "Bearer #{token}" }
      expect(response).to have_http_status(:no_content)

      get "/api/v1/auth/api_token", headers: { "Authorization" => "Bearer #{token}" }
      expect(response).to have_http_status(:unauthorized)
    end
  end
end
