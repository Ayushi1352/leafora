/** A plant's "Enquire" button sends the plant to the enquiry form (one window event), which picks it in its "Plant" list */
export const PLANT_EVENT = "leafora:plant";

/** Picks the plant in the enquiry form (the link itself scrolls down to the form) */
export const choosePlant = (plant: string) => {
  window.dispatchEvent(new CustomEvent<string>(PLANT_EVENT, { detail: plant }));
};
