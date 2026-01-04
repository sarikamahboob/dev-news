import { NextResponse } from "next/server";
import data from "../../../../data/data.json";

export async function GET(request, { params }) {
  const { slug } = params;

  const news = data.find((item) => item.slug === slug);
  if (!news) {
    return NextResponse.json({ error: "News not found" }, { status: 404 });
  }

  return NextResponse.json(news, { status: 200 });
}

export async function PATCH(request, { params }) {
  const { slug } = params;
  const requestBody = await request.json();

  const newsIndex = data.findIndex((item) => item.slug === slug);
  if (newsIndex === -1) {
    return NextResponse.json({ error: "News not found" }, { status: 404 });
  }

  const allowedFields = ["title", "description"];
  const requestFields = Object.keys(requestBody);
  const invalidFields = requestFields.filter(
    (field) => !allowedFields.includes(field)
  );

  if (invalidFields.length > 0) {
    return NextResponse.json(
      {
        error: `Only 'title' and 'description' fields can be updated. Invalid fields: ${invalidFields.join(
          ", "
        )}`,
      },
      { status: 400 }
    );
  }

  const news = data[newsIndex];
  if (requestBody.title !== undefined) {
    news.title = requestBody.title;
  }
  if (requestBody.description !== undefined) {
    news.description = requestBody.description;
  }

  return NextResponse.json(news, { status: 200 });
}

export async function DELETE(request, { params }) {
  const { slug } = params;
  const newsIndex = data.findIndex((item) => item.slug === slug);
  if (newsIndex === -1) {
    return NextResponse.json({ error: "News not found" }, { status: 404 });
  }
  const news = data[newsIndex];
  data.splice(newsIndex, 1);

  return NextResponse.json(news, { status: 200 });
}
