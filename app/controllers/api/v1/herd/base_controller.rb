module Api
  module V1
    module Herd
      class BaseController < ApplicationController
        include AuthenticateRequest

        private

        def find_animal
          id = params[:animal_id] || params[:id]
          @animal = ::Herd::Animal.find(id)
        rescue ActiveRecord::RecordNotFound
          render_error("Animal no encontrado", :not_found)
        end
      end
    end
  end
end
