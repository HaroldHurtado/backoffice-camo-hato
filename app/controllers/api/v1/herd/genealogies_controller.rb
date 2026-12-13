module Api
  module V1
    module Herd
      class GenealogiesController < BaseController
        before_action :find_animal

        # GET /api/v1/herd/animals/:animal_id/genealogy
        def show
          genealogy = @animal.genealogy
          return render_error("El animal no tiene genealogía registrada", :not_found) if genealogy.nil?

          render_data(::Herd::GenealogySerializer.call(genealogy))
        end

        # POST /api/v1/herd/animals/:animal_id/genealogy
        def create
          return render_error("El animal ya tiene genealogía registrada", :unprocessable_content) if @animal.genealogy

          genealogy = @animal.build_genealogy(genealogy_params)

          if genealogy.save
            render_data(::Herd::GenealogySerializer.call(genealogy), status: :created)
          else
            render_error(genealogy.errors.full_messages, :unprocessable_content)
          end
        end

        # PATCH/PUT /api/v1/herd/animals/:animal_id/genealogy
        def update
          genealogy = @animal.genealogy
          return render_error("El animal no tiene genealogía registrada", :not_found) if genealogy.nil?

          if genealogy.update(genealogy_params)
            render_data(::Herd::GenealogySerializer.call(genealogy))
          else
            render_error(genealogy.errors.full_messages, :unprocessable_content)
          end
        end

        # DELETE /api/v1/herd/animals/:animal_id/genealogy
        def destroy
          genealogy = @animal.genealogy
          return render_error("El animal no tiene genealogía registrada", :not_found) if genealogy.nil?

          genealogy.destroy
          head :no_content
        end

        private

        def genealogy_params
          params.require(:genealogy).permit(:sire_id, :dam_id, :conception_type)
        end
      end
    end
  end
end
