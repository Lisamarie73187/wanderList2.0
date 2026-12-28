import { getAreaName } from '../../../../services/areaName.ts';
import { generateSuggestionCategories } from '../../../../services/aiCategories.ts';
import { attachTopPlaces } from '../../../../services/categoryPlaces.ts';
import { getAreaCenter, getAreaSizeMiles } from '../../../../utils/mapArea.ts';
import { parseMapArea } from '../../../../utils/parseMapArea.ts';
import { guardAi } from '../../_lib/guard.ts';
import { readBody } from '../../_lib/readBody.ts';
import {
  badRequest,
  errorResponse,
  jsonNoStore,
} from '../../_lib/responses.ts';

export const POST = async (request: Request) => {
  const blocked = await guardAi(request, 'categories');

  if (blocked) {
    return blocked;
  }

  const area = parseMapArea(await readBody(request));

  if (!area) {
    return badRequest();
  }

  try {
    const center = getAreaCenter(area);
    const name = await getAreaName(center);
    const categories = await generateSuggestionCategories({
      name,
      center,
      ...getAreaSizeMiles(area),
    });

    return jsonNoStore({
      categories: await attachTopPlaces(categories, area),
    });
  } catch (error) {
    return errorResponse(error);
  }
};
