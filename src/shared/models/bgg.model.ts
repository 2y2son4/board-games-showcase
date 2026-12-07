export interface GameDetailsModel {
  id: string;
  name: string | string[];
  yearpublished: string;
  minplayers: string;
  maxplayers: string;
  playingtime: string;
  age: string;
  description: string;
  boardgamecategory: string[];
  image: string;
  boardgamepublisher: string[];
  size: string[];
}
