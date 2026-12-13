require "rails_helper"

RSpec.describe User, type: :model do
  subject(:user) { build(:user) }

  it { is_expected.to validate_presence_of(:email) }
  it { is_expected.to validate_uniqueness_of(:email).case_insensitive }
  it { is_expected.to have_db_index(:email).unique }
  it { is_expected.to have_db_index(:api_token_digest).unique }

  describe "token de API" do
    let(:user) { create(:user) }

    it "genera un token y guarda solo su digest" do
      token = user.generate_api_token!

      expect(token).to be_present
      expect(user.reload.api_token_digest).to eq(User.digest_api_token(token))
      expect(user.api_token_digest).not_to eq(token)
    end

    it "encuentra al usuario por token" do
      token = user.generate_api_token!

      expect(User.find_by_api_token(token)).to eq(user)
    end

    it "no encuentra con token inválido o vacío" do
      user.generate_api_token!

      expect(User.find_by_api_token("token-invalido")).to be_nil
      expect(User.find_by_api_token(nil)).to be_nil
    end

    it "revoca el token" do
      token = user.generate_api_token!
      user.revoke_api_token!

      expect(User.find_by_api_token(token)).to be_nil
    end

    it "rota el token e invalida el anterior" do
      old_token = user.generate_api_token!
      new_token = user.generate_api_token!

      expect(new_token).not_to eq(old_token)
      expect(User.find_by_api_token(old_token)).to be_nil
      expect(User.find_by_api_token(new_token)).to eq(user)
    end
  end
end
