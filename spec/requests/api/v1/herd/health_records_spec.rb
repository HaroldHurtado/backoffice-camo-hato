require "rails_helper"

RSpec.describe "Api::V1::Herd::HealthRecords", type: :request do
  let(:user) { create(:user) }
  let(:animal) { create(:animal) }

  before { sign_in user }

  describe "GET /api/v1/herd/animals/:animal_id/health_records" do
    it "lista el historial del animal en orden cronológico" do
      create(:health_record, animal: animal, event_date: Date.current - 10.days, product_name: "Antiguo")
      create(:health_record, animal: animal, event_date: Date.current, product_name: "Reciente")
      create(:health_record, animal: create(:animal), product_name: "Otro animal")

      get "/api/v1/herd/animals/#{animal.id}/health_records"

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body["data"].map { |record| record["product_name"] })
        .to eq([ "Reciente", "Antiguo" ])
    end
  end

  describe "POST /api/v1/herd/animals/:animal_id/health_records" do
    it "crea el evento sanitario" do
      expect do
        post "/api/v1/herd/animals/#{animal.id}/health_records",
             params: { health_record: { event_date: Date.current, event_type: "Vaccination", product_name: "Vacuna X", dosage: "2 ml" } },
             as: :json
      end.to change(Herd::HealthRecord, :count).by(1)

      expect(response).to have_http_status(:created)
    end

    it "calcula el período de retiro" do
      post "/api/v1/herd/animals/#{animal.id}/health_records",
           params: { health_record: { event_date: Date.current, event_type: "Vaccination", product_name: "Vacuna X", dosage: "2 ml", withdrawal_days: 10 } },
           as: :json

      body = response.parsed_body["data"]
      expect(body["withdrawal_active"]).to be(true)
      expect(body["withdrawal_end_date"]).to eq((Date.current + 10.days).iso8601)
    end

    it "rechaza una fecha futura" do
      post "/api/v1/herd/animals/#{animal.id}/health_records",
           params: { health_record: { event_date: Date.current + 1.day, event_type: "Vaccination", product_name: "Vacuna X", dosage: "2 ml" } },
           as: :json

      expect(response).to have_http_status(:unprocessable_content)
    end
  end

  describe "PATCH /api/v1/herd/animals/:animal_id/health_records/:id" do
    it "corrige la dosis" do
      record = create(:health_record, animal: animal, dosage: "2 ml")

      patch "/api/v1/herd/animals/#{animal.id}/health_records/#{record.id}",
            params: { health_record: { dosage: "5 ml" } },
            as: :json

      expect(response).to have_http_status(:ok)
      expect(record.reload.dosage).to eq("5 ml")
    end
  end

  describe "DELETE /api/v1/herd/animals/:animal_id/health_records/:id" do
    it "elimina el registro cargado por error" do
      record = create(:health_record, animal: animal)

      expect do
        delete "/api/v1/herd/animals/#{animal.id}/health_records/#{record.id}"
      end.to change(Herd::HealthRecord, :count).by(-1)

      expect(response).to have_http_status(:no_content)
    end
  end
end
