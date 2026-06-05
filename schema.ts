import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import {
  text,
  relationship,
  password,
  timestamp,
  select,
  integer,
  decimal,
  image
} from '@keystone-6/core/fields'
import { type Lists } from '.keystone/types'

export const lists = {
  User: list({
    access: allowAll,
    fields: {
      name: text({ validation: { isRequired: true } }),
      email: text({ validation: { isRequired: true }, isIndexed: 'unique' }),
      password: password({ validation: { isRequired: true } }),
      role: select({ options: ['individual, dealer'] }),
      cars: relationship({ ref: 'Car.dealer', many: true }),
      createdAt: timestamp({ defaultValue: { kind: 'now' } }),
    }
  }),
  Car: list({
    access: allowAll,
    fields: {
      brand: relationship({ ref: 'Brand.cars'}),
      model: relationship({ ref: 'Model.car' }),
      year: integer(),
      mileage: integer(),
      fuelType: relationship({ ref: 'FuelType' }),
      images: relationship({ ref: 'CarImage', many: true }),
      price: decimal({ precision: 12, scale: 3 }),
      dealer: relationship({ ref: 'User.cars' })
    }
  }),
  Brand: list({
    access: allowAll,
    fields: {
      name: text(),
      models: relationship({ ref: 'Model.brand', many: true }),
      cars: relationship({ ref: 'Car.brand', many: true })
    }
  }),
  Model: list({
    access: allowAll,
    fields: {
      name: text(),
      brand: relationship({ ref: 'Brand.models' }),
      car: relationship({ ref: 'Car.model' })
    }
  }),
  FuelType: list({
    access: allowAll,
    fields: {
      name: text()
    }
  }),
  CarImage: list({
    access: allowAll,
    fields: {
      image: image({
        storage: "images",
      })
    }
  })
} satisfies Lists
