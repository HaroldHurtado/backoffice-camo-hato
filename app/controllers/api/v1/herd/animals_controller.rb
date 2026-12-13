module Api
  module V1
    module Herd
      class AnimalsController < BaseController
        before_action :find_animal, only: %i[show update destroy]

        # GET /api/v1/herd/animals
        def index
          animals = ::Herd::AnimalsQuery.new(::Herd::Animal.all, filter_params).call
          render_data(animals.map { |animal| ::Herd::AnimalSerializer.call(animal) })
        end

        # GET /api/v1/herd/animals/:id
        def show
          render_data(::Herd::AnimalSerializer.call(@animal, detailed: true))
        end

        # POST /api/v1/herd/animals
        def create
          animal = ::Herd::Animal.new(animal_params)

          if animal.save
            render_data(::Herd::AnimalSerializer.call(animal), status: :created)
          else
            render_error(animal.errors.full_messages, :unprocessable_content)
          end
        end

        # PATCH/PUT /api/v1/herd/animals/:id
        def update
          if @animal.update(animal_params)
            render_data(::Herd::AnimalSerializer.call(@animal))
          else
            render_error(@animal.errors.full_messages, :unprocessable_content)
          end
        end

        # DELETE /api/v1/herd/animals/:id
        # Borrado lógico: el animal y su historial nunca se eliminan.
        def destroy
          if @animal.update(status: archive_status)
            render_data(::Herd::AnimalSerializer.call(@animal))
          else
            render_error(@animal.errors.full_messages, :unprocessable_content)
          end
        end

        private

        def animal_params
          params.require(:animal).permit(
            :ear_tag_code, :gender, :herd_category, :status, :name_or_number,
            :brand_code, :birth_date, :breed_or_cross, :current_weight_kg, :origin_farm_id
          )
        end

        def filter_params
          params.permit(:ear_tag, :herd_category, :status)
        end

        # Por defecto archiva; también acepta sold o deceased.
        def archive_status
          requested = (params[:archive_status].presence || "archived").to_s
          return requested if ::Herd::Animal.statuses.key?(requested) && requested != "active"

          "archived"
        end
      end
    end
  end
end
