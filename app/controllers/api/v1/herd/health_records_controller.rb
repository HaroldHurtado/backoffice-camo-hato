module Api
  module V1
    module Herd
      class HealthRecordsController < BaseController
        before_action :find_animal
        before_action :find_health_record, only: %i[update destroy]

        # GET /api/v1/herd/animals/:animal_id/health_records
        def index
          records = @animal.health_records.chronological
          render_data(records.map { |record| ::Herd::HealthRecordSerializer.call(record) })
        end

        # POST /api/v1/herd/animals/:animal_id/health_records
        def create
          record = @animal.health_records.new(health_record_params)

          if record.save
            render_data(::Herd::HealthRecordSerializer.call(record), status: :created)
          else
            render_error(record.errors.full_messages, :unprocessable_content)
          end
        end

        # PATCH/PUT /api/v1/herd/animals/:animal_id/health_records/:id
        def update
          if @health_record.update(health_record_params)
            render_data(::Herd::HealthRecordSerializer.call(@health_record))
          else
            render_error(@health_record.errors.full_messages, :unprocessable_content)
          end
        end

        # DELETE /api/v1/herd/animals/:animal_id/health_records/:id
        def destroy
          @health_record.destroy
          head :no_content
        end

        private

        def find_health_record
          @health_record = @animal.health_records.find(params[:id])
        rescue ActiveRecord::RecordNotFound
          render_error("Registro sanitario no encontrado", :not_found)
        end

        def health_record_params
          params.require(:health_record).permit(
            :event_date, :event_type, :product_name, :dosage, :withdrawal_days, :next_due_date
          )
        end
      end
    end
  end
end
