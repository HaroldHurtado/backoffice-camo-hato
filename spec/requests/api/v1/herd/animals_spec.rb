require "rails_helper"

RSpec.describe "Api::V1::Herd::Animals", type: :request do
  let(:user) { create(:user) }

  describe "sin autenticación" do
    it "responde 401" do
      get "/api/v1/herd/animals"

      expect(response).to have_http_status(:unauthorized)
      expect(response.parsed_body["errors"]).to include("Debes iniciar sesión o enviar un token válido")
    end
  end

  context "con sesión iniciada" do
    before { sign_in user }

    let!(:cow) { create(:animal, ear_tag_code: "A-1", herd_category: "Cow", gender: "Female") }
    let!(:bull) { create(:animal, :male, ear_tag_code: "B-2") }

    describe "GET /api/v1/herd/animals" do
      it "lista todos los animales" do
        get "/api/v1/herd/animals"

        expect(response).to have_http_status(:ok)
        expect(response.parsed_body["data"].map { |animal| animal["ear_tag_code"] })
          .to contain_exactly("A-1", "B-2")
      end

      it "busca por arete" do
        get "/api/v1/herd/animals", params: { ear_tag: "a-1" }

        expect(response.parsed_body["data"].map { |animal| animal["ear_tag_code"] }).to eq([ "A-1" ])
      end

      it "filtra por categoría" do
        get "/api/v1/herd/animals", params: { herd_category: "Bull" }

        expect(response.parsed_body["data"].map { |animal| animal["ear_tag_code"] }).to eq([ "B-2" ])
      end

      it "filtra por estado" do
        bull.update!(status: "sold")

        get "/api/v1/herd/animals", params: { status: "sold" }

        expect(response.parsed_body["data"].map { |animal| animal["ear_tag_code"] }).to eq([ "B-2" ])
      end
    end

    describe "GET /api/v1/herd/animals/:id" do
      it "incluye genealogía e historial sanitario" do
        dam = create(:animal)
        create(:genealogy, animal: cow, sire: nil, dam: dam)
        create(:health_record, animal: cow)

        get "/api/v1/herd/animals/#{cow.id}"

        expect(response).to have_http_status(:ok)
        body = response.parsed_body["data"]
        expect(body["genealogy"]["dam"]["id"]).to eq(dam.id)
        expect(body["health_records"].size).to eq(1)
      end

      it "responde 404 si no existe" do
        get "/api/v1/herd/animals/0"

        expect(response).to have_http_status(:not_found)
      end
    end

    describe "POST /api/v1/herd/animals" do
      it "crea un animal" do
        expect do
          post "/api/v1/herd/animals",
               params: { animal: { ear_tag_code: "C-3", gender: "Female", herd_category: "Heifer" } },
               as: :json
        end.to change(Herd::Animal, :count).by(1)

        expect(response).to have_http_status(:created)
        expect(response.parsed_body.dig("data", "ear_tag_code")).to eq("C-3")
      end

      it "rechaza un arete duplicado activo" do
        post "/api/v1/herd/animals",
             params: { animal: { ear_tag_code: "a-1", gender: "Female", herd_category: "Cow" } },
             as: :json

        expect(response).to have_http_status(:unprocessable_content)
        expect(response.parsed_body["errors"].join).to include("arete")
      end
    end

    describe "PATCH /api/v1/herd/animals/:id" do
      it "actualiza los datos" do
        patch "/api/v1/herd/animals/#{cow.id}",
              params: { animal: { name_or_number: "Manchas", current_weight_kg: 410.5 } },
              as: :json

        expect(response).to have_http_status(:ok)
        expect(cow.reload.name_or_number).to eq("Manchas")
      end

      it "no permite cambiar el id interno" do
        original_id = cow.id

        patch "/api/v1/herd/animals/#{cow.id}",
              params: { animal: { id: 999_999, name_or_number: "Manchas" } },
              as: :json

        expect(cow.reload.id).to eq(original_id)
      end
    end

    describe "DELETE /api/v1/herd/animals/:id" do
      it "archiva sin borrar el registro" do
        expect { delete "/api/v1/herd/animals/#{cow.id}" }.not_to change(Herd::Animal, :count)

        expect(response).to have_http_status(:ok)
        expect(cow.reload).to be_archived
      end

      it "permite marcarlo como vendido" do
        delete "/api/v1/herd/animals/#{cow.id}", params: { archive_status: "sold" }

        expect(cow.reload).to be_sold
      end
    end
  end

  context "con token Bearer" do
    it "autoriza la petición" do
      token = user.generate_api_token!

      get "/api/v1/herd/animals", headers: { "Authorization" => "Bearer #{token}" }

      expect(response).to have_http_status(:ok)
    end
  end
end
