require "rails_helper"

RSpec.describe "Api::V1::Auth::Passwords", type: :request do
  let(:user) { create(:user, email: "reset@example.com", password: "Password123!") }

  describe "POST /api/v1/auth/password" do
    it "envía las instrucciones por email" do
      expect do
        post "/api/v1/auth/password", params: { user: { email: user.email } }, as: :json
      end.to change { ActionMailer::Base.deliveries.count }.by(1)

      expect(response).to have_http_status(:no_content)

      mail = ActionMailer::Base.deliveries.last
      expect(mail.to).to eq([ user.email ])
      expect(mail.body.encoded).to include("/reset-password?token=")
    end

    it "responde 204 aunque el email no exista (no revela cuentas)" do
      expect do
        post "/api/v1/auth/password", params: { user: { email: "nadie@example.com" } }, as: :json
      end.not_to change { ActionMailer::Base.deliveries.count }

      expect(response).to have_http_status(:no_content)
    end
  end

  describe "PUT /api/v1/auth/password" do
    def reset_params(token:, password: "NewPassword123!", confirmation: password)
      { user: { reset_password_token: token, password: password, password_confirmation: confirmation } }
    end

    it "cambia la contraseña con un token válido" do
      token = user.send_reset_password_instructions

      put "/api/v1/auth/password", params: reset_params(token: token), as: :json

      expect(response).to have_http_status(:no_content)
      expect(user.reload.valid_password?("NewPassword123!")).to be(true)
    end

    it "invalida el token después de usarlo" do
      token = user.send_reset_password_instructions
      put "/api/v1/auth/password", params: reset_params(token: token), as: :json

      put "/api/v1/auth/password", params: reset_params(token: token, password: "OtraPassword123!"), as: :json

      expect(response).to have_http_status(:unprocessable_content)
    end

    it "rechaza un token inválido" do
      put "/api/v1/auth/password", params: reset_params(token: "invalido"), as: :json

      expect(response).to have_http_status(:unprocessable_content)
      expect(response.parsed_body["errors"]).to be_present
    end

    it "rechaza contraseñas que no coinciden" do
      token = user.send_reset_password_instructions

      put "/api/v1/auth/password",
          params: reset_params(token: token, confirmation: "otra-distinta"),
          as: :json

      expect(response).to have_http_status(:unprocessable_content)
    end
  end
end
