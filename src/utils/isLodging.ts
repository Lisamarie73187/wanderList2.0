const LODGING_PATTERN =
  /\b(lodging|lodge|hotel|motel|inn|resort|hostel|campground|camping|campsite|rv park|bed (?:&|and) breakfast|guest ?house|cabin|cottage)\b/i;

export const isLodging = (placeType: string | null): boolean =>
  placeType !== null && LODGING_PATTERN.test(placeType);
