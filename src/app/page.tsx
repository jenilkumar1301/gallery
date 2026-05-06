import Link from "next/link";

export default function HomePage() {

  const mockUrls = [
"https://euje4qig7h.ufs.sh/f/3Hl0sytRTqKu2GjuA9MmOFYI5sV3QLjXo0htW8xbJdRT1zca",
"https://euje4qig7h.ufs.sh/f/3Hl0sytRTqKu1IXDoE9jdcPCWEpIFiqNYtSoXUe37KTD9ax6",
"https://euje4qig7h.ufs.sh/f/3Hl0sytRTqKuidaMJKGgPb1A2jCYXoHnheUxODT4yE05qG73",
   ];

  const mockImages = mockUrls.map((url, index) => ({
    id: index + 1,
    url,
  }));

  return (

    <main className="">

      <div className="flex flex-wrap gap-4">

        {
          [...mockImages, ...mockImages, ...mockImages].map((image) => (

            <div key={image.id} className="w-48">

              <img src={image.url} alt="" />

            </div>

          ))
        }

      </div>

    </main>

  );

}