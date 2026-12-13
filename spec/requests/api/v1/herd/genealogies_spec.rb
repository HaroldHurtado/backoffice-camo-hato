require "rails_helper"

RSpec.describe "Api::V1::Herd::Genealogies", type: :request do
  let(:user) { create(:user) }
  let(:animal) { create(:animal, gender: "Female") }
  let(:dam) { create(:animal) }
  let(:bull) { create(:animal, :male) }

  before { sign_in user }

  describe "GET /api/v1/herd/animals/:animal_id/genealogy" do
    it "muestra la genealogía" do
      create(:genealogy, animal: animal, sire: nil, dam: dam)

      get "/api/v1/herd/animals/#{animal.id}/genealogy"

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body.dig("data", "dam", "id")).to eq(dam.id)
    end

    it "responde 404 si no existe" do
      get "/api/v1/herd/animals/#{animal.id}/genealogy"

      expect(response).to have_http_status(:not_found)
    end
  end

  describe "POST /api/v1/herd/animals/:animal_id/genealogy" do
    it "crea la genealogía con la madre" do
      expect do
        post "/api/v1/herd/animals/#{animal.id}/genealogy",
             params: { genealogy: { dam_id: dam.id } },
             as: :json
      end.to change(Herd::Genealogy, :count).by(1)

      expect(response).to have_http_status(:created)
    end

    it "rechaza una madre macho" do
      post "/api/v1/herd/animals/#{animal.id}/genealogy",
           params: { genealogy: { dam_id: bull.id } },
           as: :json

      expect(response).to have_http_status(:unprocessable_content)
      expect(response.parsed_body["errors"].join).to include("hembra")
    end

    it "rechaza si el animal ya tiene genealogía" do
      create(:genealogy, animal: animal, sire: nil, dam: dam)

      post "/api/v1/herd/animals/#{animal.id}/genealogy",
           params: { genealogy: { dam_id: create(:animal).id } },
           as: :json

      expect(response).to have_http_status(:unprocessable_content)
    end
  end

  describe "PATCH /api/v1/herd/animals/:animal_id/genealogy" do
    it "completa el padre faltante" do
      genealogy = create(:genealogy, animal: animal, sire: nil, dam: dam)

      patch "/api/v1/herd/animals/#{animal.id}/genealogy",
            params: { genealogy: { sire_id: bull.id } },
            as: :json

      expect(response).to have_http_status(:ok)
      expect(genealogy.reload.sire_id).to eq(bull.id)
    end
  end

  describe "DELETE /api/v1/herd/animals/:animal_id/genealogy" do
    it "elimina la genealogía sin afectar al animal" do
      create(:genealogy, animal: animal, sire: nil, dam: dam)

      expect { delete "/api/v1/herd/animals/#{animal.id}/genealogy" }
        .to change(Herd::Genealogy, :count).by(-1)

      expect(response).to have_http_status(:no_content)
      expect(Herd::Animal.exists?(animal.id)).to be(true)
    end
  end
end
